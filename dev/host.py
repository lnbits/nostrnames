"""Exercise the actual LNbits extension manager in a disposable FakeWallet server."""

# Test expectations intentionally use assertions.
# ruff: noqa: S101
import asyncio
import hashlib
import json
import os
import secrets
import socket
import sys
import tempfile
from pathlib import Path
from zipfile import ZipFile

import httpx
import uvicorn

ROOT = Path(__file__).resolve().parents[1]
CORE = Path(os.environ["LNBITS_CORE_PATH"]).resolve()
CONFIG = json.loads((ROOT / "config.json").read_text())
EXT, VERSION = CONFIG["id"], CONFIG["version"]
ZIP = ROOT / "dist" / f"{EXT}-{VERSION}.zip"
REGISTRY = "https://raw.githubusercontent.com/lnbits/lnbits-extensions-wasm/main/extensions-dev.json"
PUBLISHED = os.getenv("TEST_PUBLISHED") == "1"
SOURCE = REGISTRY if PUBLISHED else "https://fixtures.invalid/extensions-dev.json"


ORIGINAL = os.getenv("NOSTRNIP5_SOURCE")
LNURLP = os.getenv("LNURLP_SOURCE")
FIXTURES = {
    "nostrnip5": (ORIGINAL, "3fed76aeec0afbe373da9479a13d927fc5dc09b0"),
    "lnurlp": (LNURLP, "25b9ee9455bc635ba642bd40f6e9a4b01c9c3217"),
}
ORIGINAL_MANIFEST = "https://fixtures.invalid/python.json"


def local_artifacts():
    """Only substitute external fixture bytes. The installer checks the digest."""
    from wasmtime import Engine
    from wasmtime.component import Component

    from lnbits.core.models import extensions

    with ZipFile(ZIP) as archive:
        engine = Engine()
        module = Component(engine, archive.read(f"{EXT}/" + CONFIG["wasm"]["module"]))
        exports = module.type.exports(engine)
        for export in CONFIG["wasm"]["exports"]:
            assert export["name"] in exports, export
    archive_url = f"https://fixtures.invalid/{ZIP.name}"
    details_url = "https://fixtures.invalid/config.json"
    release = dict(
        CONFIG,
        archive=archive_url,
        details_link=details_url,
        hash=hashlib.sha256(ZIP.read_bytes()).hexdigest(),
        repo=f"https://github.com/lnbits/{EXT}",
    )

    metadata = {SOURCE: {"extensions": [release]}, details_url: CONFIG}
    archives = {archive_url: ZIP}
    metadata[ORIGINAL_MANIFEST] = {"extensions": []}
    for ext, (source, rev) in FIXTURES.items():
        if not source:
            continue
        import subprocess
        from shutil import which

        upstream = Path(source)
        original_zip = Path(os.environ["LNBITS_DATA_FOLDER"]) / f"{ext}.zip"
        git = which("git")
        if not git:
            raise RuntimeError("The original comparison requires git")
        # No shell expansion, only a pinned commit in the local test checkout.
        subprocess.run(  # noqa: S603
            [
                git,
                "-C",
                str(upstream),
                "archive",
                "--format=zip",
                f"--prefix={ext}/",
                "-o",
                str(original_zip),
                rev,
            ],
            check=True,
        )
        with ZipFile(original_zip) as archive:
            original = json.loads(archive.read(f"{ext}/config.json"))
        remote = f"https://fixtures.invalid/{ext}.zip"
        archives[remote] = original_zip
        metadata[ORIGINAL_MANIFEST]["extensions"].append(
            dict(
                original,
                id=ext,
                repo=f"https://github.com/lnbits/{ext}",
                archive=remote,
                hash=hashlib.sha256(original_zip.read_bytes()).hexdigest(),
            )
        )

    async def fetch(url, error_msg):
        return metadata[url]

    async def download(url, save_path):
        save_path.write_bytes(archives[url].read_bytes())

    extensions.extension_metadata_get = fetch
    extensions.download_url_async = download


def provider_fixture(base, lightning):
    from contextlib import asynccontextmanager

    from lnbits.core.wasm_ext.client import http
    from lnbits.utils import exchange_rates

    async def fixed_rate(currency):
        assert currency == "USD"
        return 100

    exchange_rates.get_fiat_rate_satoshis = fixed_rate

    cf = secrets.token_urlsafe(24)
    destinations = {}
    links = {}
    updates = []

    @asynccontextmanager
    async def stream(self, method, url, *, headers, content):
        req = httpx.Request(method, url, headers=headers, content=content)
        if req.url.host == "api.cloudflare.com":
            assert method == "GET"
            assert req.headers["authorization"] == "Bearer " + cf
            assert "x-api-key" not in req.headers
            if req.url.path.endswith("/datasets"):
                data = {
                    "result": {"datasets": [{"alias": "top", "meta": {"top": 500}}]}
                }
                yield httpx.Response(200, json=data, request=req)
            else:
                assert req.url.path.endswith("/datasets/top")
                data = "first.example\nsecond.example\n"
                assert req.headers["Range"] == "bytes=0-8191"
                yield httpx.Response(
                    206,
                    text=data,
                    request=req,
                    headers={"content-range": f"bytes 0-{len(data) - 1}/{len(data)}"},
                )
            return
        yield await link_response(
            req, method, headers, content, base, lightning, links, updates, destinations
        )

    class Fixture(http.SafeHttpClient):
        pass

    Fixture.stream = stream
    http.SafeHttpClient = Fixture
    return cf, updates, destinations


async def link_response(
    req, method, headers, content, base, lightning, links, updates, destinations
):
    assert req.url.host == "ln.example.org"
    assert req.headers["x-api-key"] == lightning
    assert "authorization" not in req.headers
    assert req.headers["content-type"].startswith("application/json")
    if method in {"GET", "DELETE"}:
        link_id = req.url.path.split("/")[-1]
        name = next(name for name, v in links.items() if v["id"] == link_id)
        data = links[name]
    else:
        data = json.loads(content)
    assert data["zaps"] and data["wallet"] and data["min"] <= data["max"]
    name = data["username"]
    assert data["description"] == "Lightning Address for NIP05 " + name
    assert int(data["comment_chars"]) == 255
    path = "/lnurlp/api/v1/links"
    if method != "POST":
        path += "/" + links[name]["id"]
    assert req.url.path == path
    updates.append((method, name, data["min"], data["max"]))
    if method in {"POST", "PUT"}:
        destinations.setdefault(name, []).append(data["wallet"])
    if name == "timeout":
        raise httpx.ReadTimeout("Lost provider reply", request=req)
    if LNURLP:
        # Forward the authorized payload to the real, isolated extension.
        async with httpx.AsyncClient(base_url=base, trust_env=False) as local:
            result = await local.request(method, path, headers=headers, content=content)
            result.raise_for_status()
            result = result.json()
    elif method == "DELETE":
        result = {"success": True}
    else:
        result = {"id": "link_" + name.replace(".", "_"), **data}
    if method != "DELETE":
        links[name] = result
    return httpx.Response(200, json=result, request=req)


async def verify_recovery(api, updates):
    from lnbits.core.crud.payments import get_payments
    from lnbits.core.crud.scheduler import get_scheduled_jobs_paginated
    from lnbits.core.wasm_ext.storage.crud import storage_get_row, storage_set_row
    from lnbits.core.wasm_ext.wasm.events import dispatch_wasm_invoice_paid
    from lnbits.core.wasm_ext.wasm.scheduler import dispatch_wasm_schedule
    from lnbits.helpers import sha256s

    owner = (await api.get("/api/v1/auth")).raise_for_status().json()
    wallet = owner["wallets"][0]["id"]
    jobs = await get_scheduled_jobs_paginated("extension:nostrnames", owner["id"])
    assert len(jobs.data) == 1 and jobs.data[0].handler == "recover"
    admin = await get_scheduled_jobs_paginated("extension:nostrnames", None)
    assert len(admin.data) == 1 and admin.data[0].handler == "provision-all"
    if os.getenv("TEST_API_ONLY") == "1":
        (
            await api.post(
                "/api/v1/extension/nostrnames/permissions/background-payment",
                json={
                    "wallet_id": wallet,
                    "max_amount": 1000,
                    "destination_policy": "external_allowed",
                },
            )
        ).raise_for_status()
    root = "/api/v1/ext/nostrnames/"
    sale = next(
        p
        for p in await get_payments(wallet_id=wallet, incoming=True, complete=True)
        if p.memo and "discounted@" in p.memo
    )
    assert sale.amount == 40000
    for _ in range(2):
        await dispatch_wasm_invoice_paid(sale)
        await dispatch_wasm_schedule(jobs.data[0])
    rows = (await api.get(root + "addresses")).raise_for_status().json()
    item = next(a for a in rows if a["local_part"] == "discounted")
    state = (
        (
            await api.post(
                root
                + "domain/"
                + item["domain_id"]
                + "/address/"
                + item["id"]
                + "/recover",
                json={},
            )
        )
        .raise_for_status()
        .json()
    )
    assert state.get("reward_state") == "paid", state.get("reward_state")
    # Simulate an interrupted write after the actual internal payment succeeded.
    owner_id = sha256s(owner["id"])
    row = await storage_get_row(EXT, "bonuses", item["id"], owner_id)
    assert row and row["state"] == "paid"
    await storage_set_row(EXT, "bonuses", dict(row, state="sending"), owner_id)
    await dispatch_wasm_schedule(jobs.data[0])
    recovered = await storage_get_row(EXT, "bonuses", item["id"], owner_id)
    assert recovered and recovered["state"] == "paid"
    outgoing = await get_payments(wallet_id=wallet, outgoing=True, complete=True)
    assert len([p for p in outgoing if p.tag == EXT and p.amount == -5000]) == 1
    print(
        "Verified one exact referral payout after replay and recovery",
        flush=True,
    )
    for _ in range(2):
        await dispatch_wasm_schedule(admin.data[0])
    assert updates.count(("POST", "beta.212122", 1, 10000000)) == 1, updates
    assert updates.count(("PUT", "beta.212122", 3, 3000)) == 1, updates
    assert updates.count(("POST", "timeout", 1, 10000000)) == 1, updates
    print(
        "Verified scheduled provisioning and reservation on ambiguous timeout",
        flush=True,
    )


async def run_tests(base):
    manager = "/api/v1/extension"
    endpoint = f"{manager}/{EXT}"
    async with httpx.AsyncClient(base_url=base, timeout=90, trust_env=False) as api:
        password = secrets.token_hex(18)
        login = await api.put(
            "/api/v1/auth/first_install",
            json={
                "username": "extension_admin",
                "password": password,
                "password_repeat": password,
                "first_install_token": "",
            },
        )
        token = login.raise_for_status().json()["access_token"]
        api.headers["Authorization"] = f"Bearer {token}"
        releases = (await api.get(endpoint + "/releases")).raise_for_status().json()
        matches = [
            r
            for r in releases
            if r["version"] == VERSION and r["source_repo"] == SOURCE
        ]
        assert len(matches) == 1, releases
        release = matches[0]
        assert release["hash"] == hashlib.sha256(ZIP.read_bytes()).hexdigest()
        assert {p["id"] for p in release["permissions"]} == {
            p["id"] for p in CONFIG["permissions"]
        }
        http = next(p for p in release["permissions"] if p["id"] == "http.request")
        assert http["policies"] == [{"host": "https://api.cloudflare.com"}]
        http["policies"].append({"host": "https://ln.example.org"})
        response = await api.post(
            manager,
            json={
                "ext_id": EXT,
                "archive": release["archive"],
                "source_repo": SOURCE,
                "version": VERSION,
                "permissions": release["permissions"],
            },
        )
        if response.is_error:
            raise RuntimeError(
                f"Install failed ({response.status_code}) {response.text[:400]}"
            )
        for action in ("deactivate", "activate", "enable"):
            result = await api.put(f"{endpoint}/{action}")
            assert result.raise_for_status().json()["success"], action
        print("Verified installation, permissions and reactivation", EXT, flush=True)
        for ext, (source, _) in FIXTURES.items():
            if not source:
                continue
            original = (
                (await api.get(manager + f"/{ext}/releases"))
                .raise_for_status()
                .json()[0]
            )
            (
                await api.post(
                    manager,
                    json={
                        "ext_id": ext,
                        "source_repo": ORIGINAL_MANIFEST,
                        "version": original["version"],
                        "archive": original["archive"],
                    },
                )
            ).raise_for_status()
            (await api.put(manager + f"/{ext}/enable")).raise_for_status()
        owner = (await api.get("/api/v1/auth")).raise_for_status().json()
        lightning = (
            owner["wallets"][0]["adminkey"] if LNURLP else secrets.token_urlsafe(24)
        )
        cf, updates, destinations = provider_fixture(base, lightning)
        if ORIGINAL:
            from types import SimpleNamespace

            original_services = sys.modules["nostrnip5.services"]

            def original_http(**kwargs):
                def respond(request):
                    assert request.url.host == "ln.example.org"
                    assert request.url.path == "/lnurlp/api/v1/links"
                    return httpx.Response(
                        200, json={"id": "original", **json.loads(request.content)}
                    )

                return httpx.AsyncClient(transport=httpx.MockTransport(respond))

            original_services.httpx = SimpleNamespace(AsyncClient=original_http)
        process = await asyncio.create_subprocess_exec(
            "node",
            "dev/test.mjs",
            cwd=ROOT,
            env=dict(
                os.environ,
                LNBITS_CORE_PATH=str(CORE),
                BASE_URL=base,
                ADMIN_TOKEN=token,
                CF_FIXTURE=cf,
                LN_FIXTURE=lightning,
            ),
        )
        if await process.wait():
            raise RuntimeError("Integration or Playwright test failed")
        await verify_recovery(api, updates)
        changes = destinations["beta.212122"]
        assert changes[0] == changes[1] and changes[0] != owner["wallets"][0]["id"]
        assert changes[-1] == owner["wallets"][0]["id"]
        assert not any(name in {"removed", "public"} for _, name, *_ in updates)
        assert not any(limit == 510 for _, _, _, limit in updates)
        assert [method for method, name, *_ in updates if name == "retired"] == [
            "POST",
            "GET",
            "DELETE",
        ]
        print(
            "Verified queued transfer switches recipient, deletion cancels POST, "
            "rotation preserves the wallet, deletion removes the verified link",
            flush=True,
        )
        if LNURLP:
            print(
                "Verified actual lnurlp API creation, transfer and update", flush=True
            )


async def test_server(data):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", int(os.getenv("NOSTRNAMES_TEST_PORT", "18151"))))
        port = sock.getsockname()[1]
        base = f"http://127.0.0.1:{port}"
        os.environ.update(
            HOST="127.0.0.1",
            PORT=str(port),
            LNBITS_BASEURL=base,
            LNBITS_BACKEND_WALLET_CLASS="FakeWallet",
            LNBITS_ADMIN_UI="true",
            LNBITS_ALLOW_NEW_ACCOUNTS="true",
            LNBITS_DATA_FOLDER=data,
            LNBITS_DATABASE_URL="",
            LNBITS_EXTENSIONS_PATH=data,
            LNBITS_WASM_EXTENSIONS_PATH=f"{data}/wasm_extensions",
            LNBITS_EXTENSIONS_MANIFESTS=json.dumps(
                [ORIGINAL_MANIFEST] if ORIGINAL or LNURLP else []
            ),
            LNBITS_EXTENSIONS_DEFAULT_INSTALL="[]",
            LNBITS_WASM_EXTENSIONS_MANIFESTS=json.dumps([SOURCE]),
            AUTH_HTTPS_ONLY="false",
            DEBUG="false",
            LNBITS_ENABLE_LOG_TO_FILE="false",
        )
        os.chdir(CORE)
        sys.path.insert(0, str(CORE))
        from lnbits.app import create_app
        from lnbits.settings import settings

        assert Path(settings.lnbits_path).resolve() == CORE / "lnbits"
        assert settings.lnbits_backend_wallet_class == "FakeWallet"
        if not PUBLISHED:
            local_artifacts()
        server = uvicorn.Server(uvicorn.Config(create_app(), log_level="warning"))
        serving = asyncio.create_task(server.serve(sockets=[sock]))
        try:
            async with asyncio.timeout(90):
                while not server.started:
                    if serving.done():
                        raise RuntimeError("Core failed to start")
                    await asyncio.sleep(0.05)
            await run_tests(base)
        finally:
            server.should_exit = True
            await asyncio.wait_for(serving, 15)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as data:
        asyncio.run(test_server(data))
