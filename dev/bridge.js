// Adapted from the MIT-licensed LNbits Nostr NIP-5 templates and scripts.
const {call, request, followTheme} = window.nostrnamesBridge
const origin = new URL(window.location.href).origin
const error = e =>
  Quasar.Notify.create({
    type: 'negative',
    message: e.message || 'Request failed'
  })
const download = (filename, columns, rows) =>
  request({action: 'ui.download_csv', filename, columns, rows}).catch(error)
let walletInfo = {wallets: [], currencies: [], providers: []}
const _ = {
  findWhere: (values, fields) =>
    values.find(v => Object.keys(fields).every(k => v[k] === fields[k])),
  reject: (values, filter) => values.filter(v => !filter(v))
}
async function send(method, path, body) {
  if (path === '/api/v1/currencies') return {data: walletInfo.currencies}
  if (body?.extra?.relays) body = {...body, relays: body.extra.relays}
  if (path.startsWith('/domain/ranking/')) {
    if (method === 'PATCH') {
      const rows = [
        ...new Set(
          body
            .split(/\r\n|[\r\n]/)
            .map(s => s.trim().toLowerCase())
            .filter(Boolean)
        )
      ]
      if (
        rows.some(s => !/^[a-z0-9._]{1,128}$/.test(s) || s === '.' || s === '_')
      )
        throw new Error('Invalid identifier. Check the list before importing.')
      for (let i = 0; i < rows.length; i += 30)
        await call(path, method, {
          identifiers: rows.slice(i, i + 30).join('\n')
        })
      return {data: {count: rows.length}}
    }
    let cursor = {}
    do {
      cursor = await call(path, method, cursor)
    } while (!cursor.done)
    return {data: cursor}
  }
  return {data: await call(path, method, body)}
}
const axios = {
  get: path => send('GET', path),
  put: (path, body) => send('PUT', path, body),
  post: (path, body) => send('POST', path, body)
}
const LNbits = {
  api: {request: send},
  utils: {
    notifyApiError: error,
    confirmDialog: message => Quasar.Dialog.create({message, cancel: true}),
    exportCSV: (cols, rows) =>
      download(
        'identities.csv',
        cols.map(c => c.label),
        rows.map(r => cols.map(c => r[c.field] ?? ''))
      )
  }
}
const baseMixin = {
  data() {
    return {
      base_url: origin + '/',
      providers: walletInfo.providers,
      g: {
        user: {
          admin: document.querySelector('#nostrnames').dataset.page === 'admin',
          walletOptions: walletInfo.wallets,
          wallets: walletInfo.wallets
        }
      }
    }
  },
  methods: {
    async copyText(text, message = 'Copied to clipboard') {
      try {
        await Quasar.copyToClipboard(text)
        Quasar.Notify.create({type: 'positive', message})
      } catch {
        Quasar.Dialog.create({title: 'Copy manually', message: text})
      }
    },
    open(path) {
      const url = new URL(path, origin)
      if (url.origin !== origin) throw new Error('Invalid link')
      return request({action: 'navigation.open_new_tab', url: url.href}).catch(
        error
      )
    },
    async authorizeRewards() {
      try {
        await request({
          action: 'permissions.request',
          permissions: [
            {
              id: 'wallet.pay_invoice_background',
              grant: {
                walletId: this.domainForm.data.wallet,
                maxAmount: 1000,
                destinationPolicy: 'external_allowed'
              }
            }
          ]
        })
      } catch (e) {
        error(e)
      }
    }
  }
}
