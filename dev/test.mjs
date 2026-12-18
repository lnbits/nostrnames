import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {createRequire} from 'node:module'

const {BASE_URL: base, ADMIN_TOKEN: owner, LNBITS_CORE_PATH: core} = process.env
assert.ok(base.startsWith('http://127.0.0.1:'))
const endpoint = '/api/v1/ext/nostrnames'
async function http(
  path,
  method = 'GET',
  body,
  token = owner,
  key = null,
  expected = 200
) {
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? {Authorization: 'Bearer ' + token} : {}),
      ...(key ? {'X-Api-Key': key} : {})
    },
    body: JSON.stringify(body)
  })
  const raw = await res.text()
  assert.ok(
    expected === 200 ? res.ok : res.status === expected,
    method + ' ' + path + ' ' + res.status
  )
  return raw ? JSON.parse(raw) : null
}
const call = (path, method, body, token, expected) =>
  http(endpoint + path, method, body, token, null, expected)
const password = randomUUID()
await http('/users/api/v1/user', 'POST', {
  username: 'visitor',
  password,
  password_repeat: password
})
const {access_token: visitor} = await http(
  '/api/v1/auth',
  'POST',
  {username: 'visitor', password},
  null
)
await http('/api/v1/extension/nostrnames/enable', 'PUT', undefined, visitor)
const wallet = (await call('/wallets')).wallets[0].value
const config = {
  wallet,
  domain: 'example.test',
  cost: 50,
  currency: 'sats',
  cost_extra: {max_years: 3}
}
const d = await call('/domain', 'POST', config)
const path = '/domain/' + d.id
assert.deepEqual(await call('/domains'), [d])
assert.equal(
  (await call(path + '/display', 'GET', undefined, null)).domain,
  d.domain
)
assert.deepEqual(
  (await call(path + '/nostr.json?name=Alice', 'GET', undefined, null)).names,
  {}
)
console.log('Verified domain and public lookup')
const original = Boolean(process.env.NOSTRNIP5_SOURCE)
const merchant = (await http('/api/v1/auth')).wallets.find(w => w.id === wallet)
const pk = 'a1'.repeat(32),
  otherKey = 'a2'.repeat(32)
const alice = {
  domain_id: d.id,
  local_part: 'alice',
  pubkey: pk,
  relays: ['wss://relay.example.org']
}
const issue = await call(path + '/address', 'POST', alice)
assert.equal(issue.active, false)
const active = await call(
  path + '/address/' + issue.id + '/activate',
  'PUT',
  {}
)
assert.equal(active.active, true)
const lookup = await call(
  path + '/nostr.json?name=Alice',
  'GET',
  undefined,
  null
)
assert.deepEqual(lookup, {names: {alice: pk}, relays: {[pk]: alice.relays}})
assert.equal(
  (await call('/addresses/paginated?active=true&search=alice')).total,
  1
)
console.log('Verified manual activation and public relay list')
let legacy, identity
const rawRanking = prefix =>
  fetch(base + prefix + '/domain/ranking/200', {
    method: 'PATCH',
    headers: {Authorization: 'Bearer ' + owner, 'Content-Type': 'text/plain'},
    body: 'alpha\nbeta'
  })
if (original) {
  const originalPrefix = '/nostrnip5/api/v1'
  const originalCall = (url, method, body) =>
    http(originalPrefix + url, method, body, null, merchant.adminkey)
  await http(originalPrefix + '/settings', 'PUT', {
    lnaddress_api_endpoint: 'https://ln.example.org',
    lnaddress_api_admin_key: randomUUID()
  })
  legacy = await originalCall('/domain', 'POST', config)
  const addr = '/domain/' + legacy.id + '/address'
  identity = await originalCall(addr, 'POST', {...alice, domain_id: legacy.id})
  await originalCall(addr + '/' + identity.id + '/activate', 'PUT', {})
  assert.equal((await rawRanking(originalPrefix)).status, 200)
  assert.equal(
    (await http(originalPrefix + '/ranking/search?q=alpha')).rank,
    200
  )
  console.log(
    'Verified original domain, activation and plain-text ranking import'
  )
}
const rawResult = await rawRanking(endpoint)
assert.equal(rawResult.status, 400)
assert.equal(
  (await call('/domain/ranking/200', 'PATCH', {identifiers: 'alpha\nbeta'}))
    .count,
  2
)
assert.equal((await call('/ranking/search?q=alpha')).rank, 200)
console.log('Verified JSON import and host rejection of plain text')
import jsQR from 'jsqr'
const guestWallet = (await http('/api/v1/auth', 'GET', undefined, visitor))
  .wallets[0]
await http('/users/api/v1/balance', 'PUT', {id: guestWallet.id, amount: 5000})
const pay = (bolt11, key = guestWallet.adminkey) =>
  http('/api/v1/payments', 'POST', {out: true, bolt11}, null, key)
const permissions = {
  cloudflare_access_token: process.env.CF_FIXTURE,
  lnaddress_api_endpoint: 'https://ln.example.org',
  lnaddress_api_admin_key: process.env.LN_FIXTURE,
  approved_domain: d.id
}
const noBrowser = process.env.TEST_API_ONLY === '1'
if (!noBrowser) await compare()
const outsider = async (url, method = 'GET', body) => {
  const res = await fetch(base + endpoint + url, {
    method,
    headers: {
      Authorization: 'Bearer ' + visitor,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  })
  assert.ok(
    [401, 403, 404].includes(res.status),
    method + ' ' + url + ' ' + res.status
  )
}
await outsider('/settings')
await outsider('/ranking', 'PUT', {name: 'alpha', rank: 0})
await outsider(path)
await outsider('/domain', 'POST', {...config, domain: 'other.test'})
assert.deepEqual(await call('/domains', 'GET', undefined, visitor), [])
await call(
  '/settings',
  'PUT',
  {lnaddress_api_endpoint: 'https://127.0.0.1'},
  owner,
  400
)
const settings = await call('/settings', 'PUT', permissions)
assert.equal(settings.approved_domain, d.id)
assert.equal(settings.lnaddress_configured, true)
assert.ok(
  !JSON.stringify(await call('/settings')).includes(
    permissions.lnaddress_api_admin_key
  )
)
assert.ok(
  !JSON.stringify(await call('/settings')).includes(
    permissions.cloudflare_access_token
  )
)
const done = await call('/domain/ranking/500', 'PUT', {})
assert.ok(done.done)
assert.equal((await call('/ranking/search?q=second')).rank, 500)
await call('/ranking', 'PUT', {name: 'beta', rank: 0})
assert.equal(
  (await call(path + '/search?q=beta', 'GET', undefined, null)).available,
  false
)
console.log(
  'Verified private admin settings, scoped Cloudflare HTTP and user isolation'
)

const fiatDomain = await call('/domain', 'POST', {
  ...config,
  domain: 'fiat.example.test',
  currency: 'USD',
  cost: 2.55
})
const fiatPath = '/domain/' + fiatDomain.id
const fiatQuote = await call(
  fiatPath + '/search?q=priced&years=2',
  'GET',
  undefined,
  null
)
assert.equal(fiatQuote.price, 5.1)
// Core uses int(amount * rate) for the frozen exchange rate.
const converted = Math.trunc(5.1 * 100)
assert.equal(fiatQuote.price_in_sats, converted)
const fiatOrder = await call(
  '/public' + fiatPath + '/address',
  'POST',
  {
    ...alice,
    domain_id: fiatDomain.id,
    local_part: 'priced',
    years: 2,
    create_invoice: true
  },
  null
)
await pay(fiatOrder.payment_request)
assert.ok(
  (
    await call(
      fiatPath + '/payments/' + fiatOrder.payment_hash,
      'GET',
      undefined,
      null
    )
  ).active
)
await call(
  path + '/payments/' + fiatOrder.payment_hash,
  'GET',
  undefined,
  null,
  404
)
const view = await call(
  '/addresses/paginated?domain_id=' + fiatDomain.id + '&limit=1&offset=0'
)
assert.equal(view.total, 1)
assert.equal(view.data[0].extra.price_in_sats, converted)
await call(fiatPath + '/address/' + fiatOrder.id, 'DELETE')
await call(fiatPath, 'DELETE')
console.log(
  'Verified fiat conversion, invoice amount, domain pagination and deletion'
)
const buyer = async token => call('/user/session', 'POST', {}, token)
const me = await buyer(visitor)
assert.ok(me.proof && me.buyer)
const free = await call(
  '/user' + path + '/address',
  'POST',
  {...me, ...alice, local_part: 'beta.212122'},
  null
)
assert.ok(free.active)
assert.ok(
  (await call('/user/addresses', 'GET', undefined, visitor)).some(
    a => a.id === free.id
  )
)
console.log('Verified buyer partition')
const purchase = (name, data = {}) =>
  call(
    '/public' + path + '/address',
    'POST',
    {...alice, local_part: name, create_invoice: true, ...data},
    null
  )
const status = order =>
  call(path + '/payments/' + order.payment_hash, 'GET', undefined, null)
const purchased = await purchase('public')
assert.equal((await status(purchased)).paid, false)
await pay(purchased.payment_request)
assert.ok((await status(purchased)).active)
console.log('Verified paid public purchase')

const mine = await buyer(owner)
const handle = path + '/address/' + free.id
const change = (body, code) => call('/user' + handle, 'PUT', body, null, code)
await change({...mine, pubkey: otherKey}, 403)
await change({...me, pubkey: otherKey, relays: []})
const provision = () => call('/provision', 'POST', {})
await provision()
const delivery = '/user' + handle + '/lnaddress'
await call(delivery, 'POST', {...me, min: 0, max: 1}, null, 400)
await call(delivery, 'PUT', {...me, min: 3, max: 3000}, null)
await provision()
await provision()
console.log('Verified Lightning address creation and update')
const updated = await call('/domain', 'PUT', {
  ...config,
  id: d.id,
  cost_extra: {
    ...config.cost_extra,
    transfer_secret: randomUUID(),
    promotions: [
      {
        code: 'promo',
        buyer_discount_percent: 20,
        referer_bonus_percent: 10,
        selected_referer: free.local_part
      }
    ],
    rank_cost: [{bracket: 500, amount: 80}]
  }
})
assert.ok(
  updated.cost_extra.transfers_enabled && !updated.cost_extra.transfer_secret
)
assert.equal(
  (await call(path + '/search?q=alpha&years=3', 'GET', undefined, null)).price,
  240
)
const promo = await purchase('discounted', {promo_code: 'promo'})
assert.equal(promo.extra.price_in_sats, 40)
await pay(promo.payment_request)
assert.ok((await status(promo)).active)
const code = () => call(handle + '/transfer', 'POST', me, null)
const lock = (data, expected) =>
  call(path + '/address/lock', 'PUT', data, null, expected)
const transfer = (data, expected) =>
  call(path + '/address/transfer', 'PUT', data, null, expected)
const locked = await lock(await code())
await change({...me, pubkey: pk}, 400)
await call(path + '/address/unlock', 'PUT', locked, null)
await transfer({...locked, new_owner_id: mine.buyer}, 403)
// Keep the administrator queue paused as its source changes ownership.
await call('/settings', 'PUT', {clear_lnaddress_api_admin_key: true})
await call(delivery, 'PUT', {...me, min: 5, max: 510}, null)
const oneUse = await code()
const second = await lock(oneUse)
await transfer({...second, new_owner_id: mine.buyer})
await transfer({...second, new_owner_id: me.buyer}, 403)
await lock(oneUse, 403)
await change({...me, pubkey: pk}, 403)
await change({...mine, pubkey: pk})
await call(delivery, 'PUT', {...me, min: 1, max: 10}, null, 403)
const draft = async local_part => {
  const order = await call(path + '/address', 'POST', {...alice, local_part})
  const endpoint = path + '/address/' + order.id
  await call(endpoint + '/activate', 'PUT', {})
  return endpoint
}
const stale = await draft('removed')
await call(stale, 'DELETE')
await call('/settings', 'PUT', permissions)
await provision()
const issued = await draft('retired')
await provision()
await call(issued, 'DELETE')
await provision()
console.log('Verified stale provisioning queue replacement and cancellation')
assert.equal(
  (await call('/user/addresses', 'GET', undefined, visitor)).length,
  0
)
console.log(
  'Verified exact promotion, transfer locking, unlock, replay rejection and new owner'
)
const rotate = (secret, status) =>
  call(
    path + '/address/' + purchased.id + '/rotate',
    'PUT',
    {secret, pubkey: otherKey},
    null,
    status
  )
await rotate(randomUUID(), 403)
await rotate(purchased.rotation_secret)
await provision()
assert.equal(
  (await call(path + '/nostr.json?name=Public', 'GET', undefined, null)).names
    .public,
  otherKey
)
const races = await Promise.all([
  purchase('race', {...me}),
  purchase('race', {...me})
])
await Promise.all(races.map(o => pay(o.payment_request)))
const outcomes = await Promise.all(races.map(status))
assert.equal(outcomes.filter(o => o.active).length, 1)
assert.equal(outcomes.filter(o => o.refund_owed).length, 1)
const lost = races[outcomes.findIndex(o => o.refund_owed)]
const conflict = path + '/address/' + lost.id
const refund = await call(conflict + '/reimburse')
const again = await call(conflict + '/reimburse')
assert.ok(refund.payment_hash === again.payment_hash)
await pay(refund.payment_request, merchant.adminkey)
let recovered
for (let n = 0; n < 10; n++) {
  recovered = await call(conflict + '/recover', 'POST', {})
  if (recovered.state === 'refunded') break
  await new Promise(r => setTimeout(r, 200))
}
assert.equal(recovered.state, 'refunded')
await call(conflict + '/reimburse', 'GET', undefined, owner, 400)
console.log(
  'Verified guest rotation, conflicting settlements and a single verified refund'
)

async function compare() {
  const {chromium} = createRequire(core + '/package.json')('playwright')
  const browser = await chromium.launch()
  try {
    for (const [width, height] of [
      [1440, 960],
      [390, 844]
    ]) {
      for (const dark of [false, true]) {
        for (const comparison of original ? [true, false] : [false]) {
          const profile = await browser.newContext({
            viewport: {width, height},
            timezoneId: 'UTC'
          })
          await profile.route('**/*', route =>
            route
              .request()
              .url()
              .startsWith(base + '/')
              ? route.continue()
              : route.abort()
          )
          const page = await profile.newPage()
          page.setDefaultTimeout(15000)
          const errors = []
          page.on('pageerror', e =>
            errors.push(e.name + ' ' + e.message.slice(0, 120))
          )
          page.on('console', m => {
            if (
              comparison &&
              m.location().url === base + '/nostrnip5/static/routes.json' &&
              m.text().includes('404')
            )
              return
            if (
              m.type() === 'error' ||
              /content security policy/i.test(m.text())
            )
              errors.push(m.text().slice(0, 120))
          })
          await page.addInitScript(() => {
            if (window === window.top && location.protocol === 'http:')
              localStorage.setItem('lnbits.disclaimerShown', 'true')
          })
          await profile.addCookies([
            {name: 'cookie_access_token', value: owner, url: base},
            {name: 'is_lnbits_user_authorized', value: 'true', url: base}
          ])
          const name =
            (comparison ? 'original' : 'nostrnames') +
            '-' +
            width +
            '-' +
            (dark ? 'dark' : 'light')
          const snap = async suffix => {
            await page.waitForTimeout(360)
            await page.screenshot({
              path: 'dist/' + name + '-' + suffix + '.png'
            })
          }
          const dom = comparison ? legacy.id : d.id
          const baseUI = comparison ? '/nostrnip5' : '/ext/nostrnames'
          const ui = comparison
            ? page
            : page.frameLocator('iframe.wasm-extension-frame')
          const button = (name, root = ui) =>
            root.getByRole('button', {name, exact: true}).first()
          const go = async path => {
            await page.goto(base + baseUI + path + '?dark=' + dark)
            await ui
              .locator(dark ? 'body.body--dark' : 'body.body--light')
              .waitFor()
          }
          try {
            await go(comparison ? '/' : '/admin')
            await ui.getByText('example.test', {exact: true}).first().waitFor()
            await ui
              .getByText('alice@example.test', {exact: true})
              .first()
              .waitFor()
            await snap('dashboard')
            if (!comparison && width === 1440 && !dark) {
              await ui.locator('.q-btn-dropdown__arrow').first().click()
              await ui.getByText('Bulk add identifiers', {exact: true}).click()
              const batch = ui.locator('.q-dialog textarea')
              const names = Array.from({length: 69}, (_, i) => 'zulu' + i)
              await batch.fill(names.concat(['invalid!']).join('\r\n'))
              await button('Save tier').click()
              await ui
                .getByText(
                  'Invalid identifier. Check the list before importing.',
                  {exact: true}
                )
                .waitFor()
              assert.equal(await call('/ranking/search?q=zulu0'), null)
              await batch.fill([...names, 'ZULU0', '  zulu1 ', ''].join('\r\n'))
              await ui.getByText('69 unique', {exact: true}).waitFor()
              await button('Save tier').click()
              await batch.waitFor({state: 'hidden'})
              for (const name of [
                'zulu0',
                'zulu29',
                'zulu30',
                'zulu59',
                'zulu60',
                'zulu68'
              ])
                assert.equal((await call('/ranking/search?q=' + name)).rank, 0)
              console.log(
                'Verified bulk paste, validation, CRLF, duplicate removal and batch boundaries'
              )
            }

            await button('Add domain').click()
            await ui
              .locator('.q-dialog')
              .getByPlaceholder('nostr.com')
              .waitFor()
            await snap('form')
            await go('/domain/' + dom)
            await ui
              .getByText('Base price per year', {exact: true})
              .first()
              .waitFor()
            await snap('domain')
            if (!comparison && width === 1440 && !dark) {
              await ui.getByText('Advanced', {exact: true}).first().click()
              await button('Approve referral payouts').click()
              const prompt = page
                .locator('.q-dialog')
                .filter({hasText: 'Background payments'})
              const grantUrl =
                base + '/api/v1/extension/nostrnames/permissions/background-payment'
              const [response] = await Promise.all([
                page.waitForResponse(
                  r => r.request().method() === 'POST' && r.url() === grantUrl
                ),
                button('Allow', prompt).click()
              ])
              assert.equal(response.status(), 200, 'Referral payout approval failed')
              const {grant} = await response.json()
              assert.equal(grant.wallet_id, wallet)
              assert.equal(grant.enabled, true)
            }
            await page.goto('about:blank')
            await profile.clearCookies()
            await go('/signup/' + dom)
            await ui.getByPlaceholder('yourname').fill('violet')
            await ui.getByPlaceholder('npub1…').waitFor()
            await snap('signup')
            if (!comparison && width === 390 && dark) {
              await ui.getByPlaceholder('npub1…').fill(otherKey)
              const sale = page.waitForResponse(
                r =>
                  r.request().method() === 'POST' &&
                  r.url().endsWith('/address')
              )
              await button('Generate Lightning invoice').click()
              const data = await (await sale).json()
              const [rgba, w, h] = await ui
                .locator('canvas')
                .evaluate(c => [
                  Array.from(
                    c.getContext('2d').getImageData(0, 0, c.width, c.height)
                      .data
                  ),
                  c.width,
                  c.height
                ])
              assert.ok(
                jsQR(Uint8ClampedArray.from(rgba), w, h)?.data ===
                  data.payment_request
              )
              await pay(data.payment_request)
              await ui.getByText('Recovery secret', {exact: true}).waitFor()
              assert.equal(
                await ui.getByLabel('Recovery secret').inputValue(),
                data.rotation_secret
              )
              const save = page.waitForEvent('download')
              await button('Download as CSV').click()
              await button('OK', page.locator('.q-dialog')).click()
              const download = await save
              assert.equal(download.suggestedFilename(), 'recovery.csv')
              const {readFile} = await import('node:fs/promises')
              const csv = await readFile(await download.path(), 'utf8')
              assert.ok(
                csv.includes(data.rotation_secret) && !csv.includes('?secret=')
              )
            }
            await go(
              '/rotate/' + dom + '/' + (comparison ? identity.id : issue.id)
            )
            await ui.getByText('Rotate your Nostr key', {exact: true}).waitFor()
            await snap('rotate')
            assert.deepEqual(errors, [])
            console.log('Verified', name)
          } catch (e) {
            console.error('Failed', name, errors)
            throw e
          } finally {
            await profile.close()
          }
        }
      }
    }
  } finally {
    await browser.close()
  }
}
const timeout = await purchase('timeout', {...me})
await pay(timeout.payment_request)
assert.ok((await status(timeout)).active)
try {
  await provision()
} catch (e) {
  assert.ok(e.message.endsWith('400'))
}
const {createServer} = await import('node:http')
const proxy = createServer(async (req, res) => {
  const inbound = new URL(req.url, base)
  if (inbound.pathname !== '/.well-known/nostr.json' || req.method !== 'GET') {
    res.writeHead(404)
    res.end()
    return
  }
  const result = await fetch(
    base + endpoint + path + '/nostr.json' + inbound.search
  )
  res.writeHead(result.status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin':
      result.headers.get('Access-Control-Allow-Origin') || ''
  })
  res.end(await result.text())
})
await new Promise((resolve, reject) =>
  proxy.once('error', reject).listen(18191, '127.0.0.1', resolve)
)
try {
  const result = await fetch(
    'http://127.0.0.1:18191/.well-known/nostr.json?name=Alice',
    {redirect: 'error'}
  )
  assert.equal(result.status, 200)
  assert.equal(result.headers.get('Access-Control-Allow-Origin'), '*')
  assert.deepEqual(await result.json(), lookup)
} finally {
  proxy.close()
}
console.log('Verified NIP-05 lookup through loopback reverse proxy')
