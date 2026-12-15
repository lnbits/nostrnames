function makeSignup(baseMixin, info, context) {
  const {
    domain,
    id: domain_id,
    currency,
    cost: baseCost,
    max_years: maxYears
  } = info
  const initialIdentifier = context.query.identifier || '',
    base_url = origin + '/',
    signupProfile = info.profile
  const NPUB_REGEX = /^npub1[023456789acdefghjklmnpqrstuvwxyz]{58,}$/
  const HEX_REGEX = /^[0-9a-f]{64}$/i

  function classifyPubkey(value) {
    if (!value) return 'empty'
    if (NPUB_REGEX.test(value)) return 'npub'
    if (HEX_REGEX.test(value)) return 'hex'
    return 'invalid'
  }

  function formatPrice(amount, currency) {
    if (amount === null || amount === undefined) return ''
    if (currency === 'sats') {
      return `${Math.round(amount).toLocaleString()} sats`
    }
    return `${Number(amount).toFixed(2)} ${currency}`
  }

  return {
    render: signupView,
    mixins: [baseMixin],
    data() {
      return {
        base_url,
        domain,
        domain_id,
        currency,
        baseCost,
        maxYears,
        fiat: false,
        provider: info.fiat_provider,
        form: {
          local_part: initialIdentifier || '',
          pubkey: '',
          years: Math.min(
            maxYears,
            Math.max(1, parseInt(context.query.years) || 1)
          ),
          promo_code: '',
          referer: ''
        },
        availability: {
          state: 'idle',
          price: null,
          priceFormatted: '',
          priceReason: '',
          message: ''
        },
        searchTimer: null,
        invoice: null,
        paymentChecker: null,
        creatingInvoice: false,
        success: false,
        successData: {
          local_part: '',
          address_id: '',
          rotation_secret: ''
        }
      }
    },
    computed: {
      previewHandle() {
        const name = this.form.local_part || 'yourname'
        return `${name}@${this.domain}`
      },
      pubkeyState() {
        return classifyPubkey(this.form.pubkey)
      },
      yearOptions() {
        const max = Math.max(1, parseInt(this.maxYears) || 1)
        const opts = []
        for (let i = 1; i <= max; i++) {
          opts.push({label: `${i} ${i === 1 ? 'year' : 'years'}`, value: i})
        }
        return opts
      },
      baseCostFormatted() {
        // baseCost arrives from the template as a raw string (e.g. "20000.0").
        // Run it through the same formatter the rest of the page uses so sats
        // get rounded and thousand-separated, and fiat gets two decimals plus
        // the currency suffix.
        return formatPrice(this.baseCost, this.currency)
      },
      totalFormatted() {
        if (this.availability.price == null) return ''
        return formatPrice(
          this.availability.price,
          this.availability.currency || this.currency
        )
      },
      perYearFormatted() {
        if (this.availability.price == null) return ''
        const years = Math.max(1, parseInt(this.form.years) || 1)
        return formatPrice(
          this.availability.price / years,
          this.availability.currency || this.currency
        )
      },
      successHandle() {
        return `${this.successData.local_part}@${this.domain}`
      },
      recoveryLink() {
        return (
          `${origin}/ext/nostrnames/rotate/${this.domain_id}/` +
          `${this.successData.address_id}`
        )
      }
    },
    watch: {
      'form.local_part'() {
        this.scheduleAvailabilityCheck()
      },
      'form.years'() {
        // Re-check price since some domains price per-year differently
        if (this.form.local_part) this.scheduleAvailabilityCheck(0)
      }
    },
    methods: {
      scheduleAvailabilityCheck(delay = 400) {
        clearTimeout(this.searchTimer)
        const q = (this.form.local_part || '').trim()
        if (!q) {
          this.availability = {
            state: 'idle',
            price: null,
            priceFormatted: '',
            priceReason: '',
            message: ''
          }
          return
        }
        this.availability.state = 'checking'
        this.searchTimer = setTimeout(() => this.checkAvailability(q), delay)
      },
      checkAvailability(q) {
        const years = this.form.years
        const current = () =>
          (this.form.local_part || '').trim() === q && this.form.years === years
        const params = new URLSearchParams({q, years})
        axios
          .get(`/domain/${this.domain_id}/search?${params}`)
          .then(res => {
            const data = res.data || {}
            if (!current()) return
            if (data.available && data.price != null) {
              this.availability = {
                state: 'available',
                price: data.price,
                currency: data.currency || this.currency,
                priceFormatted: formatPrice(
                  data.price,
                  data.currency || this.currency
                ),
                priceReason: data.price_reason || '',
                message: ''
              }
            } else if (data.available && !data.price) {
              this.availability = {
                state: 'invalid',
                price: null,
                priceFormatted: '',
                priceReason: '',
                message: 'This name cannot be priced. Try a different one.'
              }
            } else {
              this.availability = {
                state: 'taken',
                price: null,
                priceFormatted: '',
                priceReason: '',
                message: 'That name is already taken'
              }
            }
          })
          .catch(err => {
            if (!current()) return
            this.availability = {
              state: 'invalid',
              price: null,
              priceFormatted: '',
              priceReason: '',
              message:
                (err.response &&
                  err.response.data &&
                  err.response.data.detail) ||
                'Could not check availability'
            }
          })
      },
      claimName() {
        // Hero "Claim" CTA: smooth-scroll to the order form once the API
        // has confirmed the typed name is free.
        if (this.availability.state !== 'available') return
        this.$nextTick(() => {
          const el = document.getElementById('signup-stepper')
          if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'})
        })
      },
      changeName() {
        // Form "Change name" / choices-ribbon name chip: scroll back to the
        // hero search so the user can pick a different handle.
        const el = document.querySelector('.nip5-hero-search')
        if (el) el.scrollIntoView({behavior: 'smooth', block: 'center'})
      },
      openInWallet() {
        // The parent only accepts HTTP(S) links. Copy the URI for a wallet.
        if (!this.invoice || !this.invoice.payment_request) return
        if (this.fiat)
          return request({
            action: 'navigation.open_new_tab',
            url: this.invoice.payment_request
          }).catch(error)
        this.copyText(
          'lightning:' + this.invoice.payment_request,
          'Wallet URI copied'
        )
      },
      async pasteFromClipboard() {
        try {
          const text = await navigator.clipboard.readText()
          this.form.pubkey = (text || '').trim()
        } catch (e) {
          this.$q.notify({
            type: 'warning',
            message: 'Clipboard access denied'
          })
        }
      },
      truncate(value, head = 10, tail = 6) {
        if (!value) return ''
        if (value.length <= head + tail + 1) return value
        return `${value.slice(0, head)}…${value.slice(-tail)}`
      },
      createAddress() {
        this.creatingInvoice = true
        const payload = {
          domain_id: this.domain_id,
          local_part: this.form.local_part,
          pubkey: this.form.pubkey,
          years: this.form.years,
          create_invoice: true
        }
        if (this.fiat) payload.fiat_provider = this.provider
        if (signupProfile) Object.assign(payload, signupProfile)
        if (this.form.promo_code) payload.promo_code = this.form.promo_code
        if (this.form.referer) payload.referer = this.form.referer

        axios
          .post(
            `/${signupProfile ? 'user' : 'public'}/domain/${this.domain_id}/address`,
            payload
          )
          .then(res => {
            this.invoice = res.data
            if (res.data.active) this.finish()
            else this.startPaymentPolling()
          })
          .catch(err => {
            LNbits.utils.notifyApiError(err)
          })
          .finally(() => {
            this.creatingInvoice = false
          })
      },
      finish() {
        this.successData = {
          local_part: this.invoice.local_part,
          address_id: this.invoice.id,
          rotation_secret: this.invoice.rotation_secret
        }
        this.success = true
      },
      startPaymentPolling() {
        if (!this.invoice || !this.invoice.payment_hash) return
        this.paymentChecker = setInterval(() => {
          axios
            .get(
              `/domain/${this.domain_id}` +
                `/payments/${this.invoice.payment_hash}`
            )
            .then(res => {
              if (res.data && res.data.paid) {
                clearInterval(this.paymentChecker)
                this.paymentChecker = null
                if (res.data.active) this.finish()
                else {
                  this.invoice = null
                  this.$q.notify({
                    type: 'warning',
                    message:
                      'Name already claimed. Contact the domain owner for your refund.'
                  })
                }
              }
            })
            .catch(() => {})
        }, 3000)
      },
      downloadRecovery() {
        return download(
          'recovery.csv',
          ['Identity', 'Recovery link', 'Recovery secret'],
          [
            [
              this.successHandle,
              this.recoveryLink,
              this.successData.rotation_secret
            ]
          ]
        )
      }
    },
    beforeUnmount() {
      clearTimeout(this.searchTimer)
      if (this.paymentChecker) clearInterval(this.paymentChecker)
    },
    created() {
      if (this.form.local_part) {
        this.scheduleAvailabilityCheck(0)
      }
    }
  }
}
