async function start() {
  const root = document.querySelector('#nostrnames')
  const context = await request({action: 'context'})
  const {domain_id, address_id} = context.routeParams
  const api = '/domain/' + domain_id
  let view
  if (context.public || root.dataset.page === 'account') {
    const info = await call(api + '/display')
    if (address_id) {
      Object.assign(
        info,
        await call(api + '/address/' + address_id + '/display')
      )
      view = makeRotate(baseMixin, info, context)
    } else {
      if (!context.public)
        info.profile = await call('/user/session', 'POST', {})
      view = makeSignup(baseMixin, info, context)
    }
  } else {
    walletInfo = await call('/wallets')
    if (domain_id) {
      root.classList.add('domain')
      view = makeDomain(baseMixin, await call(api), context)
    } else {
      root.classList.add('dashboard')
      view = makeIndex(baseMixin, null, context)
    }
  }
  const app = Vue.createApp(view)
  app.use(Quasar, {plugins: {Notify: Quasar.Notify, Dialog: Quasar.Dialog}})
  app.component('qrcode-vue', QrcodeVue.default)
  app.config.errorHandler = error
  await followTheme()
  app.mount(root)
}
start().catch(e => {
  document.querySelector('#nostrnames').textContent = e.message
})
