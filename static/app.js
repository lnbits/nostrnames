const indexView = (()=>{
const { createCommentVNode: _createCommentVNode, resolveComponent: _resolveComponent, createVNode: _createVNode, createElementVNode: _createElementVNode, createTextVNode: _createTextVNode, withCtx: _withCtx, openBlock: _openBlock, createBlock: _createBlock, toDisplayString: _toDisplayString, createElementBlock: _createElementBlock, resolveDirective: _resolveDirective, withDirectives: _withDirectives, renderList: _renderList, Fragment: _Fragment, withKeys: _withKeys, withModifiers: _withModifiers } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md" }
const _hoisted_2 = { class: "col-12 col-md-8 col-lg-8 q-gutter-y-md" }
const _hoisted_3 = { class: "row items-center no-wrap q-mb-md" }
const _hoisted_4 = { class: "row q-col-gutter-md q-mt-lg" }
const _hoisted_5 = { class: "col-12 col-sm-4" }
const _hoisted_6 = ["textContent"]
const _hoisted_7 = { class: "col-12 col-sm-4" }
const _hoisted_8 = { class: "text-caption text-grey-7" }
const _hoisted_9 = { key: 0 }
const _hoisted_10 = ["textContent"]
const _hoisted_11 = { class: "col-12 col-sm-4" }
const _hoisted_12 = { class: "text-caption text-grey-7" }
const _hoisted_13 = ["textContent"]
const _hoisted_14 = { class: "row items-center q-col-gutter-sm" }
const _hoisted_15 = { class: "col-12 col-sm-auto" }
const _hoisted_16 = { class: "col-12 col-sm-auto" }
const _hoisted_17 = { class: "col-12 col-sm-auto" }
const _hoisted_18 = { class: "row items-center no-wrap q-mb-md" }
const _hoisted_19 = { class: "col-auto" }
const _hoisted_20 = {
  key: 0,
  class: "text-center q-py-xl"
}
const _hoisted_21 = {
  key: 1,
  class: "nip5-table-scroll"
}
const _hoisted_22 = ["textContent"]
const _hoisted_23 = ["onClick"]
const _hoisted_24 = ["textContent"]
const _hoisted_25 = ["textContent"]
const _hoisted_26 = { class: "row items-center no-wrap q-mb-sm" }
const _hoisted_27 = { class: "col-auto" }
const _hoisted_28 = { class: "row q-col-gutter-sm q-mb-md items-center" }
const _hoisted_29 = { class: "col-12 col-md-6" }
const _hoisted_30 = { class: "col-12 col-md-auto" }
const _hoisted_31 = {
  key: 0,
  class: "q-mb-md"
}
const _hoisted_32 = ["textContent"]
const _hoisted_33 = { class: "nip5-table-scroll" }
const _hoisted_34 = { class: "full-width text-center q-py-xl" }
const _hoisted_35 = ["textContent"]
const _hoisted_36 = ["textContent"]
const _hoisted_37 = ["textContent"]
const _hoisted_38 = ["textContent"]
const _hoisted_39 = ["textContent"]
const _hoisted_40 = ["textContent"]
const _hoisted_41 = {
  key: 1,
  class: "text-grey-5"
}
const _hoisted_42 = { class: "col-12 col-md-4 q-gutter-y-md" }
const _hoisted_43 = { class: "row q-mt-lg" }
const _hoisted_44 = { class: "text-h6 q-mb-xs" }
const _hoisted_45 = { key: 0 }
const _hoisted_46 = { key: 1 }
const _hoisted_47 = ["textContent"]
const _hoisted_48 = { class: "row q-mt-lg" }
const _hoisted_49 = { key: 0 }
const _hoisted_50 = { key: 1 }
const _hoisted_51 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_52 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_53 = {
  key: 0,
  class: "row items-center q-col-gutter-sm q-mt-sm"
}
const _hoisted_54 = { class: "col-auto" }
const _hoisted_55 = ["textContent"]
const _hoisted_56 = {
  key: 0,
  class: "col-auto"
}
const _hoisted_57 = ["textContent"]
const _hoisted_58 = { class: "text-caption" }
const _hoisted_59 = ["textContent"]
const _hoisted_60 = ["textContent"]
const _hoisted_61 = ["textContent"]
const _hoisted_62 = { class: "row q-mt-lg" }
const _hoisted_63 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_64 = { class: "row q-col-gutter-sm items-start" }
const _hoisted_65 = { class: "col" }
const _hoisted_66 = { class: "col-auto" }
const _hoisted_67 = {
  key: 0,
  class: "nip5-empty-state"
}
const _hoisted_68 = { class: "text-caption" }
const _hoisted_69 = ["textContent"]
const _hoisted_70 = { class: "row items-center no-wrap q-mb-md" }
const _hoisted_71 = { class: "col" }
const _hoisted_72 = ["textContent"]
const _hoisted_73 = { class: "text-caption text-grey-7" }
const _hoisted_74 = ["textContent"]
const _hoisted_75 = { class: "row q-mt-md" }
const _hoisted_76 = { class: "row q-mt-sm" }
const _hoisted_77 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_78 = ["textContent"]
const _hoisted_79 = ["textContent"]
const _hoisted_80 = { class: "q-mt-md" }
const _hoisted_81 = {
  key: 1,
  class: "text-caption text-grey-7 q-mt-xs"
}
const _hoisted_82 = ["textContent"]
const _hoisted_83 = ["textContent"]
const _hoisted_84 = { class: "row q-mt-lg" }
const _hoisted_85 = { class: "text-grey-7 text-caption" }
const _hoisted_86 = ["textContent"]
const _hoisted_87 = {
  key: 0,
  class: "q-mt-md"
}
const _hoisted_88 = { class: "row q-mt-md q-gutter-sm" }
const _hoisted_89 = {
  key: 1,
  class: "q-mt-md"
}
const _hoisted_90 = { class: "row items-center" }
const _hoisted_91 = ["textContent"]
const _hoisted_92 = ["textContent"]
const _hoisted_93 = {
  key: 0,
  class: "text-caption text-grey-7"
}
const _hoisted_94 = ["onClick"]

return function render(_ctx, _cache) {
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_avatar = _resolveComponent("q-avatar")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_btn_dropdown = _resolveComponent("q-btn-dropdown")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_menu = _resolveComponent("q-menu")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_toggle = _resolveComponent("q-toggle")
  const _component_q_chip = _resolveComponent("q-chip")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_form = _resolveComponent("q-form")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_q_banner = _resolveComponent("q-banner")
  const _component_q_space = _resolveComponent("q-space")
  const _component_q_checkbox = _resolveComponent("q-checkbox")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_responsive = _resolveComponent("q-responsive")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createCommentVNode(" Quick start (only shown before first domain) "),
      (!_ctx.domains.length)
        ? (_openBlock(), _createBlock(_component_q_card, {
            key: 0,
            class: "q-pa-lg"
          }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_3, [
                _createVNode(_component_q_icon, {
                  name: "flag",
                  size: "32px",
                  color: "primary",
                  class: "q-mr-md"
                }),
                _cache[0] || (_cache[0] = _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("div", { class: "text-h6" }, "Get started"),
                  _createElementVNode("div", { class: "text-caption text-grey-7" }, " Three steps to start selling Nostr identities on a domain you own. ")
                ], -1 /* CACHED */))
              ]),
              _createVNode(_component_q_list, { dense: "" }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_item, null, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_avatar, {
                            size: "28px",
                            color: "primary",
                            "text-color": "white"
                          }, {
                            default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                              _createTextVNode("1", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                            default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                              _createTextVNode("Add a domain", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_item_label, { caption: "" }, {
                            default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                              _createTextVNode(" Pick a wallet, currency, and base price per year. ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, { side: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            color: "primary",
                            icon: "add",
                            label: "Add domain",
                            onClick: $event => (_ctx.formDialog.show = true)
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_separator, { spaced: "" }),
                  _createVNode(_component_q_item, null, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_avatar, {
                            size: "28px",
                            color: "grey-5",
                            "text-color": "white"
                          }, {
                            default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                              _createTextVNode("2", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                            default: _withCtx(() => [...(_cache[5] || (_cache[5] = [
                              _createTextVNode(" Point the domain to LNbits ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_item_label, { caption: "" }, {
                            default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                              _createTextVNode(" Proxy ", -1 /* CACHED */),
                              _createElementVNode("span", { class: "text-monospace" }, "/.well-known/nostr.json", -1 /* CACHED */),
                              _createTextVNode(" on your domain to the extension's public feed. See the README for nginx and Caddy examples. ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_separator, { spaced: "" }),
                  _createVNode(_component_q_item, null, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_avatar, {
                            size: "28px",
                            color: "grey-5",
                            "text-color": "white"
                          }, {
                            default: _withCtx(() => [...(_cache[7] || (_cache[7] = [
                              _createTextVNode("3", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                            default: _withCtx(() => [...(_cache[8] || (_cache[8] = [
                              _createTextVNode(" Share your signup link ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_item_label, { caption: "" }, {
                            default: _withCtx(() => [...(_cache[9] || (_cache[9] = [
                              _createTextVNode(" Every domain has a public signup page. Copy its URL from the Domains table once the domain is created. ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          }))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" KPI strip "),
      _createElementVNode("div", _hoisted_4, [
        _createElementVNode("div", _hoisted_5, [
          _createVNode(_component_q_card, { class: "q-pa-md" }, {
            default: _withCtx(() => [
              _cache[10] || (_cache[10] = _createElementVNode("div", { class: "text-caption text-grey-7" }, "Domains", -1 /* CACHED */)),
              _createElementVNode("div", {
                class: "text-h5",
                textContent: _toDisplayString(_ctx.domains.length)
              }, null, 8 /* PROPS */, _hoisted_6)
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _createElementVNode("div", _hoisted_7, [
          _createVNode(_component_q_card, { class: "q-pa-md" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_8, [
                _cache[11] || (_cache[11] = _createTextVNode(" Identities", -1 /* CACHED */)),
                (_ctx.showOnlyActiveAddresses)
                  ? (_openBlock(), _createElementBlock("span", _hoisted_9, " (active)"))
                  : _createCommentVNode("v-if", true)
              ]),
              _createElementVNode("div", {
                class: "text-h5",
                textContent: _toDisplayString(_ctx.addressesTable.pagination.rowsNumber || 0)
              }, null, 8 /* PROPS */, _hoisted_10)
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _createElementVNode("div", _hoisted_11, [
          _createVNode(_component_q_card, { class: "q-pa-md" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_12, [
                _cache[13] || (_cache[13] = _createTextVNode(" Refunds pending ", -1 /* CACHED */)),
                _createVNode(_component_q_icon, {
                  name: "info",
                  size: "xs",
                  class: "q-ml-xs"
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_tooltip, null, {
                      default: _withCtx(() => [...(_cache[12] || (_cache[12] = [
                        _createTextVNode("Sum of refunds visible on the current page.", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _createElementVNode("div", {
                class: "text-h5",
                textContent: _toDisplayString(_ctx.pendingRefundsFormatted)
              }, null, 8 /* PROPS */, _hoisted_13)
            ]),
            _: 1 /* STABLE */
          })
        ])
      ]),
      _createCommentVNode(" Action bar "),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_14, [
                _createElementVNode("div", _hoisted_15, [
                  _createVNode(_component_q_btn, {
                    unelevated: "",
                    color: "primary",
                    icon: "add",
                    label: "Add domain",
                    class: "full-width",
                    onClick: $event => (_ctx.formDialog.show = true)
                  }, null, 8 /* PROPS */, ["onClick"])
                ]),
                _createElementVNode("div", _hoisted_16, [
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "primary",
                    icon: "person_add",
                    label: "Issue identity manually",
                    class: "full-width",
                    onClick: $event => (_ctx.addressFormDialog.show = true)
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[14] || (_cache[14] = [
                          _createTextVNode(" Create a verified identity for a user without requiring Lightning payment. ", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ]),
                _cache[19] || (_cache[19] = _createElementVNode("div", { class: "col" }, null, -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_17, [
                  (_ctx.g.user.admin)
                    ? (_openBlock(), _createBlock(_component_q_btn_dropdown, {
                        key: 0,
                        onClick: $event => (_ctx.settingsFormDialog.show = true),
                        outline: "",
                        split: "",
                        color: "grey-7",
                        icon: "settings",
                        label: "Settings",
                        class: "full-width"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_list, null, {
                            default: _withCtx(() => [
                              _withDirectives((_openBlock(), _createBlock(_component_q_item, {
                                clickable: "",
                                onClick: $event => (_ctx.rankingFormDialog.show = true)
                              }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_item_section, { avatar: "" }, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_icon, {
                                        name: "list_alt",
                                        color: "grey-7"
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  }),
                                  _createVNode(_component_q_item_section, null, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_item_label, null, {
                                        default: _withCtx(() => [...(_cache[15] || (_cache[15] = [
                                          _createTextVNode("Bulk add identifiers", -1 /* CACHED */)
                                        ]))]),
                                        _: 1 /* STABLE */
                                      }),
                                      _createVNode(_component_q_item_label, { caption: "" }, {
                                        default: _withCtx(() => [...(_cache[16] || (_cache[16] = [
                                          _createTextVNode(" Paste a list to assign them to a ranking tier. ", -1 /* CACHED */)
                                        ]))]),
                                        _: 1 /* STABLE */
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  })
                                ]),
                                _: 1 /* STABLE */
                              }, 8 /* PROPS */, ["onClick"])), [
                                [_directive_close_popup]
                              ]),
                              _withDirectives((_openBlock(), _createBlock(_component_q_item, {
                                clickable: "",
                                onClick: $event => (_ctx.identifierFormDialog.show = true)
                              }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_item_section, { avatar: "" }, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_icon, {
                                        name: "search",
                                        color: "grey-7"
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  }),
                                  _createVNode(_component_q_item_section, null, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_item_label, null, {
                                        default: _withCtx(() => [...(_cache[17] || (_cache[17] = [
                                          _createTextVNode("Manage identifier rankings", -1 /* CACHED */)
                                        ]))]),
                                        _: 1 /* STABLE */
                                      }),
                                      _createVNode(_component_q_item_label, { caption: "" }, {
                                        default: _withCtx(() => [...(_cache[18] || (_cache[18] = [
                                          _createTextVNode(" Search an identifier and change its tier. ", -1 /* CACHED */)
                                        ]))]),
                                        _: 1 /* STABLE */
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  })
                                ]),
                                _: 1 /* STABLE */
                              }, 8 /* PROPS */, ["onClick"])), [
                                [_directive_close_popup]
                              ])
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["onClick"]))
                    : (_openBlock(), _createBlock(_component_q_btn, {
                        key: 1,
                        flat: "",
                        color: "grey-7",
                        icon: "settings",
                        label: "Admin",
                        onClick: $event => (_ctx.open('/ext/nostrnames/admin'))
                      }, null, 8 /* PROPS */, ["onClick"]))
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createCommentVNode(" Domains table "),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_18, [
                _cache[21] || (_cache[21] = _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("div", { class: "text-subtitle1" }, "Domains"),
                  _createElementVNode("div", { class: "text-caption text-grey-7" }, " Domains you sell Nostr identities on. ")
                ], -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_19, [
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey-7",
                    icon: "file_download",
                    onClick: _ctx.exportCSV
                  }, {
                    default: _withCtx(() => [...(_cache[20] || (_cache[20] = [
                      _createTextVNode(" Export CSV ", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              (!_ctx.domains.length)
                ? (_openBlock(), _createElementBlock("div", _hoisted_20, [
                    _createVNode(_component_q_icon, {
                      name: "dns",
                      size: "48px",
                      color: "grey-5"
                    }),
                    _cache[22] || (_cache[22] = _createElementVNode("div", { class: "text-subtitle1 q-mt-sm" }, "No domains yet", -1 /* CACHED */)),
                    _cache[23] || (_cache[23] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Add a domain you own to start selling verified Nostr identities. ", -1 /* CACHED */)),
                    _createVNode(_component_q_btn, {
                      unelevated: "",
                      color: "primary",
                      icon: "add",
                      label: "Add domain",
                      onClick: $event => (_ctx.formDialog.show = true)
                    }, null, 8 /* PROPS */, ["onClick"])
                  ]))
                : (_openBlock(), _createElementBlock("div", _hoisted_21, [
                    _createVNode(_component_q_table, {
                      dense: "",
                      flat: "",
                      rows: _ctx.domains,
                      "row-key": "id",
                      columns: _ctx.domainsTable.columns,
                      pagination: _ctx.domainsTable.pagination,
                      "onUpdate:pagination": $event => ((_ctx.domainsTable.pagination) = $event)
                    }, {
                      header: _withCtx((props) => [
                        _createVNode(_component_q_tr, { props: props }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_th, { "auto-width": "" }, {
                              default: _withCtx(() => [...(_cache[24] || (_cache[24] = [
                                _createTextVNode("Actions", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }),
                            (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                              return (_openBlock(), _createBlock(_component_q_th, {
                                key: col.name,
                                props: props
                              }, {
                                default: _withCtx(() => [
                                  _createTextVNode(_toDisplayString(col.label), 1 /* TEXT */)
                                ]),
                                _: 2 /* DYNAMIC */
                              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                            }), 128 /* KEYED_FRAGMENT */))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                      ]),
                      body: _withCtx((props) => [
                        _createVNode(_component_q_tr, { props: props }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_td, {
                              "auto-width": "",
                              class: "nip5-actions-cell"
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  size: "sm",
                                  icon: "content_copy",
                                  color: "grey-7",
                                  onClick: $event => (_ctx.copySignupLink(props.row.id))
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[25] || (_cache[25] = [
                                        _createTextVNode("Copy signup link", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["onClick"]),
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  size: "sm",
                                  icon: "vpn_key",
                                  color: "grey-7",
                                  onClick: $event => (_ctx.copyText(props.row.id, 'Domain ID copied'))
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[26] || (_cache[26] = [
                                        _createTextVNode("Copy domain ID (use in nginx / Caddy config)", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["onClick"]),
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  size: "sm",
                                  icon: "open_in_new",
                                  color: "grey-7",
                                  onClick: $event => (_ctx.open('/ext/nostrnames/signup/' + props.row.id))
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[27] || (_cache[27] = [
                                        _createTextVNode("Open signup page", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["onClick"]),
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  size: "sm",
                                  icon: "edit",
                                  color: "grey-7",
                                  onClick: $event => (_ctx.open('/ext/nostrnames/domain/' + props.row.id))
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[28] || (_cache[28] = [
                                        _createTextVNode("Edit domain", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["onClick"]),
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  size: "sm",
                                  icon: "more_vert",
                                  color: "grey-7"
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[29] || (_cache[29] = [
                                        _createTextVNode("More actions", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    }),
                                    _createVNode(_component_q_menu, { "auto-close": "" }, {
                                      default: _withCtx(() => [
                                        _createVNode(_component_q_list, {
                                          dense: "",
                                          style: {"min-width":"200px"}
                                        }, {
                                          default: _withCtx(() => [
                                            _createVNode(_component_q_item, {
                                              clickable: "",
                                              onClick: $event => (_ctx.openLookupTester(props.row))
                                            }, {
                                              default: _withCtx(() => [
                                                _createVNode(_component_q_item_section, { avatar: "" }, {
                                                  default: _withCtx(() => [
                                                    _createVNode(_component_q_icon, { name: "fact_check" })
                                                  ]),
                                                  _: 1 /* STABLE */
                                                }),
                                                _createVNode(_component_q_item_section, null, {
                                                  default: _withCtx(() => [...(_cache[30] || (_cache[30] = [
                                                    _createTextVNode("Test NIP-05 lookup", -1 /* CACHED */)
                                                  ]))]),
                                                  _: 1 /* STABLE */
                                                })
                                              ]),
                                              _: 1 /* STABLE */
                                            }, 8 /* PROPS */, ["onClick"]),
                                            _createVNode(_component_q_item, {
                                              clickable: "",
                                              onClick: $event => (_ctx.filterByDomain(props.row.id))
                                            }, {
                                              default: _withCtx(() => [
                                                _createVNode(_component_q_item_section, { avatar: "" }, {
                                                  default: _withCtx(() => [
                                                    _createVNode(_component_q_icon, { name: "filter_list" })
                                                  ]),
                                                  _: 1 /* STABLE */
                                                }),
                                                _createVNode(_component_q_item_section, null, {
                                                  default: _withCtx(() => [...(_cache[31] || (_cache[31] = [
                                                    _createTextVNode(" Show only this domain's identities ", -1 /* CACHED */)
                                                  ]))]),
                                                  _: 1 /* STABLE */
                                                })
                                              ]),
                                              _: 1 /* STABLE */
                                            }, 8 /* PROPS */, ["onClick"]),
                                            _createVNode(_component_q_separator),
                                            _createVNode(_component_q_item, {
                                              clickable: "",
                                              onClick: $event => (_ctx.deleteDomain(props.row.id)),
                                              class: "text-negative"
                                            }, {
                                              default: _withCtx(() => [
                                                _createVNode(_component_q_item_section, { avatar: "" }, {
                                                  default: _withCtx(() => [
                                                    _createVNode(_component_q_icon, {
                                                      name: "delete",
                                                      color: "negative"
                                                    })
                                                  ]),
                                                  _: 1 /* STABLE */
                                                }),
                                                _createVNode(_component_q_item_section, null, {
                                                  default: _withCtx(() => [...(_cache[32] || (_cache[32] = [
                                                    _createTextVNode("Delete domain", -1 /* CACHED */)
                                                  ]))]),
                                                  _: 1 /* STABLE */
                                                })
                                              ]),
                                              _: 1 /* STABLE */
                                            }, 8 /* PROPS */, ["onClick"])
                                          ]),
                                          _: 2 /* DYNAMIC */
                                        }, 1024 /* DYNAMIC_SLOTS */)
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1024 /* DYNAMIC_SLOTS */)
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            _createVNode(_component_q_td, {
                              key: "domain",
                              props: props
                            }, {
                              default: _withCtx(() => [
                                _createElementVNode("div", {
                                  class: "text-weight-medium",
                                  textContent: _toDisplayString(props.row.domain)
                                }, null, 8 /* PROPS */, _hoisted_22),
                                _createElementVNode("div", {
                                  class: "text-caption text-grey-7 cursor-pointer",
                                  onClick: $event => (_ctx.copyText(props.row.id, 'Domain ID copied'))
                                }, [
                                  _createVNode(_component_q_icon, {
                                    name: "vpn_key",
                                    size: "xs",
                                    class: "q-mr-xs"
                                  }),
                                  _createElementVNode("span", {
                                    class: "text-monospace",
                                    textContent: _toDisplayString(props.row.id)
                                  }, null, 8 /* PROPS */, _hoisted_24),
                                  _createVNode(_component_q_icon, {
                                    name: "content_copy",
                                    size: "xs",
                                    class: "q-ml-xs"
                                  }),
                                  _createVNode(_component_q_tooltip, null, {
                                    default: _withCtx(() => [...(_cache[33] || (_cache[33] = [
                                      _createTextVNode("Click to copy. Use this domain ID in your nginx or Caddyfile config.", -1 /* CACHED */)
                                    ]))]),
                                    _: 1 /* STABLE */
                                  })
                                ], 8 /* PROPS */, _hoisted_23)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                            _createVNode(_component_q_td, {
                              key: "price",
                              props: props
                            }, {
                              default: _withCtx(() => [
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(_ctx.formatPrice(props.row.cost, props.row.currency))
                                }, null, 8 /* PROPS */, _hoisted_25),
                                _cache[34] || (_cache[34] = _createElementVNode("span", { class: "text-caption text-grey-7" }, " / year", -1 /* CACHED */))
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                            _createVNode(_component_q_td, {
                              key: "currency",
                              props: props,
                              textContent: _toDisplayString(props.row.currency)
                            }, null, 8 /* PROPS */, ["props", "textContent"]),
                            _createVNode(_component_q_td, {
                              key: "time",
                              props: props,
                              textContent: _toDisplayString(props.row.time)
                            }, null, 8 /* PROPS */, ["props", "textContent"])
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination"])
                  ]))
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createCommentVNode(" Addresses table "),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_26, [
                _cache[36] || (_cache[36] = _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("div", { class: "text-subtitle1" }, "Identities"),
                  _createElementVNode("div", { class: "text-caption text-grey-7" }, " Every Nostr handle sold or issued across your domains. ")
                ], -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_27, [
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey-7",
                    icon: "file_download",
                    onClick: _ctx.exportAddressesCSV
                  }, {
                    default: _withCtx(() => [...(_cache[35] || (_cache[35] = [
                      _createTextVNode(" Export CSV ", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              _createElementVNode("div", _hoisted_28, [
                _createElementVNode("div", _hoisted_29, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.addressesTable.search,
                    "onUpdate:modelValue": $event => ((_ctx.addressesTable.search) = $event),
                    modelModifiers: { trim: true },
                    label: "Search by name or public key",
                    debounce: "300"
                  }, {
                    prepend: _withCtx(() => [
                      _createVNode(_component_q_icon, { name: "search" })
                    ]),
                    append: _withCtx(() => [
                      (_ctx.addressesTable.search)
                        ? (_openBlock(), _createBlock(_component_q_icon, {
                            key: 0,
                            name: "close",
                            class: "cursor-pointer",
                            onClick: $event => (_ctx.addressesTable.search = '')
                          }, null, 8 /* PROPS */, ["onClick"]))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", _hoisted_30, [
                  _createVNode(_component_q_toggle, {
                    modelValue: _ctx.showOnlyActiveAddresses,
                    "onUpdate:modelValue": [$event => ((_ctx.showOnlyActiveAddresses) = $event), $event => (_ctx.getAddresses())],
                    label: "Active only"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              _createCommentVNode(" Domain filter chips "),
              (_ctx.domains.length > 1)
                ? (_openBlock(), _createElementBlock("div", _hoisted_31, [
                    _cache[38] || (_cache[38] = _createElementVNode("span", { class: "text-caption text-grey-7 q-mr-sm" }, "Domain:", -1 /* CACHED */)),
                    _createVNode(_component_q_chip, {
                      dense: "",
                      clickable: "",
                      outline: !!_ctx.domainFilter,
                      color: !_ctx.domainFilter ? 'primary' : undefined,
                      "text-color": !_ctx.domainFilter ? 'white' : undefined,
                      onClick: $event => (_ctx.setDomainFilter(null))
                    }, {
                      default: _withCtx(() => [...(_cache[37] || (_cache[37] = [
                        _createTextVNode(" All ", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["outline", "color", "text-color", "onClick"]),
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.domains, (d) => {
                      return (_openBlock(), _createBlock(_component_q_chip, {
                        key: d.id,
                        dense: "",
                        clickable: "",
                        outline: _ctx.domainFilter !== d.id,
                        color: _ctx.domainFilter === d.id ? 'primary' : undefined,
                        "text-color": _ctx.domainFilter === d.id ? 'white' : undefined,
                        onClick: $event => (_ctx.setDomainFilter(d.id))
                      }, {
                        default: _withCtx(() => [
                          _createElementVNode("span", {
                            textContent: _toDisplayString(d.domain)
                          }, null, 8 /* PROPS */, _hoisted_32)
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["outline", "color", "text-color", "onClick"]))
                    }), 128 /* KEYED_FRAGMENT */))
                  ]))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_33, [
                _createVNode(_component_q_table, {
                  dense: "",
                  flat: "",
                  rows: _ctx.addresses,
                  "row-key": "id",
                  columns: _ctx.addressesTable.columns,
                  pagination: _ctx.addressesTable.pagination,
                  "onUpdate:pagination": $event => ((_ctx.addressesTable.pagination) = $event),
                  onRequest: _ctx.getAddresses
                }, {
                  header: _withCtx((props) => [
                    _createVNode(_component_q_tr, { props: props }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_th, { "auto-width": "" }, {
                          default: _withCtx(() => [...(_cache[39] || (_cache[39] = [
                            _createTextVNode("Actions", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        }),
                        (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                          return (_openBlock(), _createBlock(_component_q_th, {
                            key: col.name,
                            props: props
                          }, {
                            default: _withCtx(() => [
                              _createTextVNode(_toDisplayString(col.label), 1 /* TEXT */)
                            ]),
                            _: 2 /* DYNAMIC */
                          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                        }), 128 /* KEYED_FRAGMENT */))
                      ]),
                      _: 2 /* DYNAMIC */
                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                  ]),
                  "no-data": _withCtx(() => [
                    _createElementVNode("div", _hoisted_34, [
                      _createVNode(_component_q_icon, {
                        name: "alternate_email",
                        size: "48px",
                        color: "grey-5"
                      }),
                      _cache[40] || (_cache[40] = _createElementVNode("div", { class: "text-subtitle1 q-mt-sm" }, "No identities yet", -1 /* CACHED */)),
                      _cache[41] || (_cache[41] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " Share your signup link or issue an identity manually. ", -1 /* CACHED */))
                    ])
                  ]),
                  body: _withCtx((props) => [
                    _createVNode(_component_q_tr, { props: props }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_td, {
                          "auto-width": "",
                          class: "nip5-actions-cell"
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_btn, {
                              flat: "",
                              dense: "",
                              round: "",
                              size: "sm",
                              icon: "autorenew",
                              color: "grey-7",
                              onClick: $event => (_ctx.open('/ext/nostrnames/rotate/' + props.row.domain_id + '/' + props.row.id))
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_tooltip, null, {
                                  default: _withCtx(() => [...(_cache[42] || (_cache[42] = [
                                    _createTextVNode("Open rotation page", -1 /* CACHED */)
                                  ]))]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"]),
                            _createVNode(_component_q_btn, {
                              flat: "",
                              dense: "",
                              round: "",
                              size: "sm",
                              icon: "edit",
                              color: "grey-7",
                              onClick: $event => (_ctx.editAddress(props.row))
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_tooltip, null, {
                                  default: _withCtx(() => [...(_cache[43] || (_cache[43] = [
                                    _createTextVNode("Edit", -1 /* CACHED */)
                                  ]))]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"]),
                            _createVNode(_component_q_btn, {
                              flat: "",
                              dense: "",
                              round: "",
                              size: "sm",
                              icon: "more_vert",
                              color: "grey-7"
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_tooltip, null, {
                                  default: _withCtx(() => [...(_cache[44] || (_cache[44] = [
                                    _createTextVNode("More actions", -1 /* CACHED */)
                                  ]))]),
                                  _: 1 /* STABLE */
                                }),
                                _createVNode(_component_q_menu, { "auto-close": "" }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_list, {
                                      dense: "",
                                      style: {"min-width":"200px"}
                                    }, {
                                      default: _withCtx(() => [
                                        _createVNode(_component_q_item, {
                                          clickable: "",
                                          disable: props.row.active == true,
                                          onClick: $event => (_ctx.activateAddress(props.row.domain_id, props.row.id))
                                        }, {
                                          default: _withCtx(() => [
                                            _createVNode(_component_q_item_section, { avatar: "" }, {
                                              default: _withCtx(() => [
                                                _createVNode(_component_q_icon, {
                                                  name: "check_circle",
                                                  color: "positive"
                                                })
                                              ]),
                                              _: 1 /* STABLE */
                                            }),
                                            _createVNode(_component_q_item_section, null, {
                                              default: _withCtx(() => [...(_cache[45] || (_cache[45] = [
                                                _createTextVNode(" Activate without payment ", -1 /* CACHED */)
                                              ]))]),
                                              _: 1 /* STABLE */
                                            })
                                          ]),
                                          _: 1 /* STABLE */
                                        }, 8 /* PROPS */, ["disable", "onClick"]),
                                        _createVNode(_component_q_separator),
                                        _createVNode(_component_q_item, {
                                          clickable: "",
                                          onClick: $event => (_ctx.deleteAddress(props.row.id)),
                                          class: "text-negative"
                                        }, {
                                          default: _withCtx(() => [
                                            _createVNode(_component_q_item_section, { avatar: "" }, {
                                              default: _withCtx(() => [
                                                _createVNode(_component_q_icon, {
                                                  name: "delete",
                                                  color: "negative"
                                                })
                                              ]),
                                              _: 1 /* STABLE */
                                            }),
                                            _createVNode(_component_q_item_section, null, {
                                              default: _withCtx(() => [...(_cache[46] || (_cache[46] = [
                                                _createTextVNode("Delete identity", -1 /* CACHED */)
                                              ]))]),
                                              _: 1 /* STABLE */
                                            })
                                          ]),
                                          _: 1 /* STABLE */
                                        }, 8 /* PROPS */, ["onClick"])
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1024 /* DYNAMIC_SLOTS */)
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */),
                        _createVNode(_component_q_td, {
                          key: "handle",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("span", {
                              class: "text-monospace",
                              textContent: _toDisplayString(_ctx.addressFullName(props.row))
                            }, null, 8 /* PROPS */, _hoisted_35),
                            _createVNode(_component_q_tooltip, null, {
                              default: _withCtx(() => [
                                _cache[47] || (_cache[47] = _createTextVNode(" Domain ID: ", -1 /* CACHED */)),
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(props.row.domain_id)
                                }, null, 8 /* PROPS */, _hoisted_36),
                                _cache[48] || (_cache[48] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                _cache[49] || (_cache[49] = _createTextVNode(" Address ID: ", -1 /* CACHED */)),
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(props.row.id)
                                }, null, 8 /* PROPS */, _hoisted_37)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                        _createVNode(_component_q_td, {
                          key: "pubkey",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("span", {
                              class: "text-monospace",
                              textContent: _toDisplayString(_ctx.truncate(props.row.pubkey, 10, 6))
                            }, null, 8 /* PROPS */, _hoisted_38),
                            (props.row.pubkey)
                              ? (_openBlock(), _createBlock(_component_q_btn, {
                                  key: 0,
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  size: "xs",
                                  icon: "content_copy",
                                  class: "q-ml-xs",
                                  onClick: $event => (_ctx.copyText(props.row.pubkey, 'Public key copied'))
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[50] || (_cache[50] = [
                                        _createTextVNode("Copy full key", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["onClick"]))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                        _createVNode(_component_q_td, {
                          key: "status",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_chip, {
                              dense: "",
                              color: _ctx.statusChip(props.row).color,
                              "text-color": "white"
                            }, {
                              default: _withCtx(() => [
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(_ctx.statusChip(props.row).label)
                                }, null, 8 /* PROPS */, _hoisted_39)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                        _createVNode(_component_q_td, {
                          key: "refund",
                          props: props
                        }, {
                          default: _withCtx(() => [
                            (props.row.reimburse_amount > 0)
                              ? (_openBlock(), _createBlock(_component_q_chip, {
                                  key: 0,
                                  dense: "",
                                  clickable: "",
                                  color: "warning",
                                  "text-color": "white",
                                  icon: "paid",
                                  onClick: $event => (_ctx.showReimburseInvoice(props.row))
                                }, {
                                  default: _withCtx(() => [
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(Math.round(props.row.reimburse_amount).toLocaleString() + ' sats')
                                    }, null, 8 /* PROPS */, _hoisted_40),
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[51] || (_cache[51] = [
                                        _createTextVNode("Click to generate refund invoice", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["onClick"]))
                              : (_openBlock(), _createElementBlock("span", _hoisted_41, "—"))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]),
                        _createVNode(_component_q_td, {
                          key: "time",
                          props: props,
                          textContent: _toDisplayString(props.row.time)
                        }, null, 8 /* PROPS */, ["props", "textContent"])
                      ]),
                      _: 2 /* DYNAMIC */
                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "onRequest"])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createCommentVNode(" Right column: intro + API docs "),
    _createElementVNode("div", _hoisted_42, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [...(_cache[52] || (_cache[52] = [
              _createElementVNode("div", { class: "text-h6" }, "LNbits Nostr identities", -1 /* CACHED */),
              _createElementVNode("div", { class: "text-caption text-grey-7 q-mt-xs" }, " Sell verified NIP-05 handles on domains you own. Buyers pay over Lightning and can rotate their Nostr key anytime. ", -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "info",
                    label: "Guide",
                    "content-inset-level": 0.5
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, { flat: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, { class: "q-pb-sm" }, {
                            default: _withCtx(() => [...(_cache[53] || (_cache[53] = [
                              _createElementVNode("div", { class: "text-subtitle2 q-mb-sm" }, "Usage", -1 /* CACHED */),
                              _createElementVNode("ol", {
                                class: "q-my-none q-pl-md",
                                style: {"line-height":"1.6"}
                              }, [
                                _createElementVNode("li", null, [
                                  _createTextVNode("Click "),
                                  _createElementVNode("strong", null, "Add domain"),
                                  _createTextVNode(".")
                                ]),
                                _createElementVNode("li", null, " Pick a wallet, currency, base price per year, and the domain you own. "),
                                _createElementVNode("li", null, "Share the signup link from the Domains table.")
                              ], -1 /* CACHED */),
                              _createElementVNode("div", { class: "text-caption text-grey-7 q-mt-sm" }, " You need to own the domain and run a web server for it. ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_separator),
                          _createVNode(_component_q_card_section, { class: "q-pb-sm" }, {
                            default: _withCtx(() => [...(_cache[54] || (_cache[54] = [
                              _createElementVNode("div", { class: "text-subtitle2 q-mb-sm" }, "Installation", -1 /* CACHED */),
                              _createElementVNode("div", { class: "text-caption text-grey-8 q-mb-sm" }, " Proxy your domain's well-known endpoint to LNbits: ", -1 /* CACHED */),
                              _createElementVNode("div", { class: "text-caption text-grey-7" }, "From", -1 /* CACHED */),
                              _createElementVNode("div", {
                                class: "text-monospace text-caption q-mb-sm",
                                style: {"overflow-wrap":"anywhere","word-break":"break-all"}
                              }, " https://{your_domain}/.well-known/nostr.json ", -1 /* CACHED */),
                              _createElementVNode("div", { class: "text-caption text-grey-7" }, "To", -1 /* CACHED */),
                              _createElementVNode("div", {
                                class: "text-monospace text-caption",
                                style: {"overflow-wrap":"anywhere","word-break":"break-all"}
                              }, " https://{your_lnbits}/api/v1/ext/nostrnames/domain/{domain_id}/nostr.json ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_separator),
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [...(_cache[55] || (_cache[55] = [
                              _createElementVNode("div", { class: "text-subtitle2 q-mb-sm" }, "Example nginx config", -1 /* CACHED */),
                              _createElementVNode("pre", {
                                class: "nip5-code-block q-pa-md rounded-borders",
                                style: {"overflow-x":"auto","font-size":"11px","white-space":"pre","margin":"0"}
                              }, "proxy_cache_path /tmp/nginx_cache keys_zone=nip5_cache:5m\n    levels=1:2 inactive=300s max_size=100m use_temp_path=off;\n\nlocation /.well-known/nostr.json {\n    proxy_pass https://{your_lnbits}/api/v1/ext/nostrnames/domain/{domain_id}/nostr.json;\n    proxy_set_header Host {your_lnbits};\n    proxy_ssl_server_name on;\n\n    expires 5m;\n    add_header Cache-Control \"public, no-transform\";\n\n    proxy_cache nip5_cache;\n    proxy_cache_lock on;\n    proxy_cache_valid 200 300s;\n    proxy_cache_use_stale error timeout invalid_header updating\n        http_500 http_502 http_503 http_504;\n}", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }),
                          _createVNode(_component_q_separator),
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [...(_cache[56] || (_cache[56] = [
                              _createElementVNode("div", { class: "text-subtitle2 q-mb-sm" }, "Example Caddyfile", -1 /* CACHED */),
                              _createElementVNode("div", { class: "text-caption text-grey-8 q-mb-sm" }, [
                                _createTextVNode(" Drop this into your site block. Replace "),
                                _createElementVNode("span", { class: "text-monospace" }, "{your_lnbits}"),
                                _createTextVNode(" with your LNbits host and "),
                                _createElementVNode("span", { class: "text-monospace" }, "{domain_id}"),
                                _createTextVNode(" with the domain ID shown next to your domain in the table above. ")
                              ], -1 /* CACHED */),
                              _createElementVNode("pre", {
                                class: "nip5-code-block q-pa-md rounded-borders",
                                style: {"overflow-x":"auto","font-size":"11px","white-space":"pre","margin":"0"}
                              }, "{your_domain} {\n    handle /.well-known/nostr.json {\n        reverse_proxy https://{your_lnbits} {\n            header_up Host {your_lnbits}\n            rewrite /api/v1/ext/nostrnames/domain/{domain_id}/nostr.json?{query}\n        }\n        header Cache-Control \"public, max-age=300, no-transform\"\n    }\n\n    # ...your other site config...\n}", -1 /* CACHED */),
                              _createElementVNode("div", { class: "text-caption text-grey-7 q-mt-sm" }, " Caddy auto-provisions TLS, so no extra cert config is needed. ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "sell",
                    label: "Pricing strategies",
                    "content-inset-level": 0.5
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, { flat: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [
                              _cache[67] || (_cache[67] = _createElementVNode("div", { class: "text-caption text-grey-8 q-mb-md" }, " Every sale starts at the base price. The highest matching premium is added on top, then discounts are applied last. ", -1 /* CACHED */)),
                              _createVNode(_component_q_list, {
                                dense: "",
                                separator: ""
                              }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_item, null, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_item_section, {
                                        avatar: "",
                                        top: ""
                                      }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_avatar, {
                                            size: "28px",
                                            color: "primary",
                                            "text-color": "white"
                                          }, {
                                            default: _withCtx(() => [
                                              _createVNode(_component_q_icon, {
                                                name: "payments",
                                                size: "16px"
                                              })
                                            ]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      }),
                                      _createVNode(_component_q_item_section, null, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                                            default: _withCtx(() => [...(_cache[57] || (_cache[57] = [
                                              _createTextVNode("Base price", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          }),
                                          _createVNode(_component_q_item_label, { caption: "" }, {
                                            default: _withCtx(() => [...(_cache[58] || (_cache[58] = [
                                              _createTextVNode(" Default per-year price every handle pays. ", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  }),
                                  _createVNode(_component_q_item, null, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_item_section, {
                                        avatar: "",
                                        top: ""
                                      }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_avatar, {
                                            size: "28px",
                                            color: "primary",
                                            "text-color": "white"
                                          }, {
                                            default: _withCtx(() => [
                                              _createVNode(_component_q_icon, {
                                                name: "straighten",
                                                size: "16px"
                                              })
                                            ]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      }),
                                      _createVNode(_component_q_item_section, null, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                                            default: _withCtx(() => [...(_cache[59] || (_cache[59] = [
                                              _createTextVNode("Length-based", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          }),
                                          _createVNode(_component_q_item_label, { caption: "" }, {
                                            default: _withCtx(() => [...(_cache[60] || (_cache[60] = [
                                              _createTextVNode(" Charge more for short handles. Example: 8× for ≤3 chars, 4× for ≤4, 2× for ≤6. ", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  }),
                                  _createVNode(_component_q_item, null, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_item_section, {
                                        avatar: "",
                                        top: ""
                                      }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_avatar, {
                                            size: "28px",
                                            color: "primary",
                                            "text-color": "white"
                                          }, {
                                            default: _withCtx(() => [
                                              _createVNode(_component_q_icon, {
                                                name: "trending_up",
                                                size: "16px"
                                              })
                                            ]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      }),
                                      _createVNode(_component_q_item_section, null, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                                            default: _withCtx(() => [...(_cache[61] || (_cache[61] = [
                                              _createTextVNode("Popularity tiers", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          }),
                                          _createVNode(_component_q_item_label, { caption: "" }, {
                                            default: _withCtx(() => [...(_cache[62] || (_cache[62] = [
                                              _createTextVNode(" Charge more for names on Cloudflare's top-domains list. Needs a Cloudflare token in Settings. ", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  }),
                                  _createVNode(_component_q_item, null, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_item_section, {
                                        avatar: "",
                                        top: ""
                                      }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_avatar, {
                                            size: "28px",
                                            color: "primary",
                                            "text-color": "white"
                                          }, {
                                            default: _withCtx(() => [
                                              _createVNode(_component_q_icon, {
                                                name: "local_offer",
                                                size: "16px"
                                              })
                                            ]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      }),
                                      _createVNode(_component_q_item_section, null, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                                            default: _withCtx(() => [...(_cache[63] || (_cache[63] = [
                                              _createTextVNode("Promo codes", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          }),
                                          _createVNode(_component_q_item_label, { caption: "" }, {
                                            default: _withCtx(() => [...(_cache[64] || (_cache[64] = [
                                              _createTextVNode(" Percentage discounts for launches, partners, or giveaways. ", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  }),
                                  _createVNode(_component_q_item, null, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_item_section, {
                                        avatar: "",
                                        top: ""
                                      }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_avatar, {
                                            size: "28px",
                                            color: "primary",
                                            "text-color": "white"
                                          }, {
                                            default: _withCtx(() => [
                                              _createVNode(_component_q_icon, {
                                                name: "schedule",
                                                size: "16px"
                                              })
                                            ]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      }),
                                      _createVNode(_component_q_item_section, null, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                                            default: _withCtx(() => [...(_cache[65] || (_cache[65] = [
                                              _createTextVNode("Years per purchase", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          }),
                                          _createVNode(_component_q_item_label, { caption: "" }, {
                                            default: _withCtx(() => [...(_cache[66] || (_cache[66] = [
                                              _createTextVNode(" Cap how many years a buyer can register at once. The yearly price is multiplied by the years chosen. ", -1 /* CACHED */)
                                            ]))]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  })
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "api",
                    label: "API info",
                    "content-inset-level": 0.5
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_expansion_item, {
                        group: "api",
                        dense: "",
                        "expand-separator": "",
                        label: "List Domains"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card, null, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_card_section, null, {
                                default: _withCtx(() => [
                                  _cache[68] || (_cache[68] = _createElementVNode("code", null, [
                                    _createElementVNode("span", { class: "text-blue" }, "GET"),
                                    _createTextVNode(" /api/v1/ext/nostrnames/domains")
                                  ], -1 /* CACHED */)),
                                  _cache[69] || (_cache[69] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Headers", -1 /* CACHED */)),
                                  _cache[70] || (_cache[70] = _createElementVNode("code", null, "{\"Authorization\": \"Bearer <session>\"}", -1 /* CACHED */)),
                                  _cache[71] || (_cache[71] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                  _cache[72] || (_cache[72] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Body (application/json) ", -1 /* CACHED */)),
                                  _cache[73] || (_cache[73] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Returns 200 OK (application/json) ", -1 /* CACHED */)),
                                  _cache[74] || (_cache[74] = _createElementVNode("code", null, "[<domain_object>, ...]", -1 /* CACHED */)),
                                  _cache[75] || (_cache[75] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Curl example", -1 /* CACHED */)),
                                  _createElementVNode("code", null, "curl -X GET " + _toDisplayString(_ctx.base_url) + "api/v1/ext/nostrnames/domains -H \"Authorization: Bearer <session>\" ", 1 /* TEXT */)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_expansion_item, {
                        group: "api",
                        dense: "",
                        "expand-separator": "",
                        label: "List Addresses"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card, null, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_card_section, null, {
                                default: _withCtx(() => [
                                  _cache[76] || (_cache[76] = _createElementVNode("code", null, [
                                    _createElementVNode("span", { class: "text-blue" }, "GET"),
                                    _createTextVNode(" /api/v1/ext/nostrnames/addresses")
                                  ], -1 /* CACHED */)),
                                  _cache[77] || (_cache[77] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Headers", -1 /* CACHED */)),
                                  _cache[78] || (_cache[78] = _createElementVNode("code", null, "{\"Authorization\": \"Bearer <session>\"}", -1 /* CACHED */)),
                                  _cache[79] || (_cache[79] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                  _cache[80] || (_cache[80] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Body (application/json) ", -1 /* CACHED */)),
                                  _cache[81] || (_cache[81] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Returns 200 OK (application/json) ", -1 /* CACHED */)),
                                  _cache[82] || (_cache[82] = _createElementVNode("code", null, "[<address_object>, ...]", -1 /* CACHED */)),
                                  _cache[83] || (_cache[83] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Curl example", -1 /* CACHED */)),
                                  _createElementVNode("code", null, "curl -X GET " + _toDisplayString(_ctx.base_url) + "api/v1/ext/nostrnames/addresses -H \"Authorization: Bearer <session>\" ", 1 /* TEXT */)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_expansion_item, {
                        group: "api",
                        dense: "",
                        "expand-separator": "",
                        label: "Fetch Domain"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card, null, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_card_section, null, {
                                default: _withCtx(() => [
                                  _cache[84] || (_cache[84] = _createElementVNode("code", null, [
                                    _createElementVNode("span", { class: "text-blue" }, "GET"),
                                    _createTextVNode(" /api/v1/ext/nostrnames/domain/{domain_id}")
                                  ], -1 /* CACHED */)),
                                  _cache[85] || (_cache[85] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Headers", -1 /* CACHED */)),
                                  _cache[86] || (_cache[86] = _createElementVNode("code", null, "{\"Authorization\": \"Bearer <session>\"}", -1 /* CACHED */)),
                                  _cache[87] || (_cache[87] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                  _cache[88] || (_cache[88] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Body (application/json) ", -1 /* CACHED */)),
                                  _cache[89] || (_cache[89] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Returns 200 OK (application/json) ", -1 /* CACHED */)),
                                  _cache[90] || (_cache[90] = _createElementVNode("code", null, "{domain_object}", -1 /* CACHED */)),
                                  _cache[91] || (_cache[91] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Curl example", -1 /* CACHED */)),
                                  _createElementVNode("code", null, "curl -X GET " + _toDisplayString(_ctx.base_url) + "api/v1/ext/nostrnames/domain/{domain_id} -H \"Authorization: Bearer <session>\" ", 1 /* TEXT */)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_expansion_item, {
                        group: "api",
                        dense: "",
                        "expand-separator": "",
                        label: "Create Domain"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card, null, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_card_section, null, {
                                default: _withCtx(() => [
                                  _cache[92] || (_cache[92] = _createElementVNode("code", null, [
                                    _createElementVNode("span", { class: "text-blue" }, "POST"),
                                    _createTextVNode(" /api/v1/ext/nostrnames/domain")
                                  ], -1 /* CACHED */)),
                                  _cache[93] || (_cache[93] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Headers", -1 /* CACHED */)),
                                  _cache[94] || (_cache[94] = _createElementVNode("code", null, "{\"Authorization\": \"Bearer <session>\"}", -1 /* CACHED */)),
                                  _cache[95] || (_cache[95] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                  _cache[96] || (_cache[96] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Body (application/json) ", -1 /* CACHED */)),
                                  _cache[97] || (_cache[97] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Returns 200 OK (application/json) ", -1 /* CACHED */)),
                                  _cache[98] || (_cache[98] = _createElementVNode("code", null, "{domain_object}", -1 /* CACHED */)),
                                  _cache[99] || (_cache[99] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Curl example", -1 /* CACHED */)),
                                  _createElementVNode("code", null, "curl -X POST " + _toDisplayString(_ctx.base_url) + "api/v1/ext/nostrnames/domain -H \"Authorization: Bearer <session>\" ", 1 /* TEXT */)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_expansion_item, {
                        group: "api",
                        dense: "",
                        "expand-separator": "",
                        label: "Create Address"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card, null, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_card_section, null, {
                                default: _withCtx(() => [
                                  _cache[100] || (_cache[100] = _createElementVNode("code", null, [
                                    _createElementVNode("span", { class: "text-blue" }, "POST"),
                                    _createTextVNode(" /api/v1/ext/nostrnames/domain/{domain_id}/address")
                                  ], -1 /* CACHED */)),
                                  _cache[101] || (_cache[101] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Headers", -1 /* CACHED */)),
                                  _cache[102] || (_cache[102] = _createElementVNode("code", null, "{\"Authorization\": \"Bearer <session>\"}", -1 /* CACHED */)),
                                  _cache[103] || (_cache[103] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                  _cache[104] || (_cache[104] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Body (application/json) ", -1 /* CACHED */)),
                                  _cache[105] || (_cache[105] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Returns 200 OK (application/json) ", -1 /* CACHED */)),
                                  _cache[106] || (_cache[106] = _createElementVNode("code", null, "{address_object}", -1 /* CACHED */)),
                                  _cache[107] || (_cache[107] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Curl example", -1 /* CACHED */)),
                                  _createElementVNode("code", null, "curl -X POST " + _toDisplayString(_ctx.base_url) + "api/v1/ext/nostrnames/domain/{domain_id}/address -H \"Authorization: Bearer <session>\" ", 1 /* TEXT */)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_expansion_item, {
                        group: "api",
                        dense: "",
                        "expand-separator": "",
                        label: "Check Invoice Payment Status"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card, null, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_card_section, null, {
                                default: _withCtx(() => [
                                  _cache[108] || (_cache[108] = _createElementVNode("code", null, [
                                    _createElementVNode("span", { class: "text-blue" }, "GET"),
                                    _createTextVNode(" /api/v1/ext/nostrnames/domain/{domain_id}/payments/{payment_hash}")
                                  ], -1 /* CACHED */)),
                                  _cache[109] || (_cache[109] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Headers", -1 /* CACHED */)),
                                  _cache[110] || (_cache[110] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Body (application/json) ", -1 /* CACHED */)),
                                  _cache[111] || (_cache[111] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " Returns 200 OK (application/json) ", -1 /* CACHED */)),
                                  _cache[112] || (_cache[112] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, "Curl example", -1 /* CACHED */)),
                                  _createElementVNode("code", null, "curl -X GET " + _toDisplayString(_ctx.base_url) + "api/v1/ext/nostrnames/domain/{domain_id}/payments/{payment_hash} -H \"Authorization: Bearer <session>\" ", 1 /* TEXT */)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createCommentVNode(" New/Edit domain dialog "),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.formDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.formDialog.show) = $event),
      position: "top",
      onHide: _ctx.closeFormDialog
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl nip5-dialog-card" }, {
          default: _withCtx(() => [
            _cache[114] || (_cache[114] = _createElementVNode("div", { class: "text-h6 q-mb-md" }, "Add domain", -1 /* CACHED */)),
            _createVNode(_component_q_form, {
              onSubmit: _ctx.saveDomain,
              class: "q-gutter-md"
            }, {
              default: _withCtx(() => [
                (!_ctx.formDialog.data.id)
                  ? (_openBlock(), _createBlock(_component_q_select, {
                      key: 0,
                      filled: "",
                      dense: "",
                      "emit-value": "",
                      modelValue: _ctx.formDialog.data.wallet,
                      "onUpdate:modelValue": $event => ((_ctx.formDialog.data.wallet) = $event),
                      options: _ctx.g.user.walletOptions,
                      label: "Wallet",
                      hint: "Payments for this domain will be credited here."
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]))
                  : _createCommentVNode("v-if", true),
                _createVNode(_component_q_select, {
                  filled: "",
                  dense: "",
                  "emit-value": "",
                  modelValue: _ctx.formDialog.data.currency,
                  "onUpdate:modelValue": $event => ((_ctx.formDialog.data.currency) = $event),
                  options: _ctx.currencyOptions,
                  label: "Currency",
                  hint: "Prices are displayed to buyers in this currency."
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                (!_ctx.formDialog.data.id)
                  ? (_openBlock(), _createBlock(_component_q_input, {
                      key: 1,
                      filled: "",
                      dense: "",
                      modelValue: _ctx.formDialog.data.domain,
                      "onUpdate:modelValue": $event => ((_ctx.formDialog.data.domain) = $event),
                      modelModifiers: { trim: true },
                      label: "Domain",
                      placeholder: "nostr.com",
                      hint: "The domain you will serve nostr.json from."
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                  : _createCommentVNode("v-if", true),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialog.data.cost,
                  "onUpdate:modelValue": $event => ((_ctx.formDialog.data.cost) = $event),
                  type: "number",
                  min: "0",
                  step: "any",
                  label: "Base price per year",
                  hint: "Standard price. You can add premium pricing for short or popular names after creating the domain."
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.formDialog.data.cost_extra.max_years,
                  "onUpdate:modelValue": $event => ((_ctx.formDialog.data.cost_extra.max_years) = $event),
                  type: "number",
                  min: "1",
                  step: "1",
                  label: "Maximum years per purchase",
                  hint: "How long a buyer can register a handle at once."
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createElementVNode("div", _hoisted_43, [
                  _createVNode(_component_q_btn, {
                    unelevated: "",
                    color: "primary",
                    disable: _ctx.formDialog.data.wallet == null || _ctx.formDialog.data.currency == null,
                    type: "submit",
                    label: "Create domain"
                  }, null, 8 /* PROPS */, ["disable"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey-7",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[113] || (_cache[113] = [
                      _createTextVNode("Cancel", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["onSubmit"])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]),
    _createCommentVNode(" Manual address dialog "),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.addressFormDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.addressFormDialog.show) = $event),
      position: "top",
      onHide: _ctx.closeAddressFormDialog
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl nip5-dialog-card" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_44, [
              (_ctx.addressFormDialog.data.id)
                ? (_openBlock(), _createElementBlock("span", _hoisted_45, "Edit identity"))
                : (_openBlock(), _createElementBlock("span", _hoisted_46, "Issue identity manually"))
            ]),
            _cache[116] || (_cache[116] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Use this to create or edit a verified identity without requiring a Lightning payment. ", -1 /* CACHED */)),
            _createVNode(_component_q_form, {
              onSubmit: _ctx.saveAddress,
              class: "q-gutter-md"
            }, {
              default: _withCtx(() => [
                (!_ctx.addressFormDialog.data.id)
                  ? (_openBlock(), _createBlock(_component_q_select, {
                      key: 0,
                      filled: "",
                      dense: "",
                      "emit-value": "",
                      modelValue: _ctx.addressFormDialog.data.domain_id,
                      "onUpdate:modelValue": $event => ((_ctx.addressFormDialog.data.domain_id) = $event),
                      options: _ctx.domainOptions,
                      label: "Domain"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]))
                  : _createCommentVNode("v-if", true),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.addressFormDialog.data.pubkey,
                  "onUpdate:modelValue": $event => ((_ctx.addressFormDialog.data.pubkey) = $event),
                  modelModifiers: { trim: true },
                  label: "Public key",
                  placeholder: "npub1… or 64-character hex",
                  hint: "The user's Nostr public key."
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                (!_ctx.addressFormDialog.data.id)
                  ? (_openBlock(), _createBlock(_component_q_input, {
                      key: 1,
                      filled: "",
                      dense: "",
                      modelValue: _ctx.addressFormDialog.data.local_part,
                      "onUpdate:modelValue": $event => ((_ctx.addressFormDialog.data.local_part) = $event),
                      modelModifiers: { trim: true },
                      label: "Name",
                      placeholder: "yourname",
                      hint: "The handle before the @."
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                  : _createCommentVNode("v-if", true),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.addressFormDialog.data.relay,
                  "onUpdate:modelValue": $event => ((_ctx.addressFormDialog.data.relay) = $event),
                  onKeydown: _withKeys(_ctx.addRelayForAddress, ["enter"]),
                  type: "text",
                  label: "Relays (optional)",
                  hint: "Hit enter or + to add each relay URL."
                }, {
                  append: _withCtx(() => [
                    _createVNode(_component_q_btn, {
                      flat: "",
                      dense: "",
                      round: "",
                      icon: "add",
                      onClick: _ctx.addRelayForAddress
                    }, null, 8 /* PROPS */, ["onClick"])
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onKeydown"]),
                _createElementVNode("div", null, [
                  (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.addressFormDialog.data.extra.relays, (relay) => {
                    return (_openBlock(), _createBlock(_component_q_chip, {
                      key: relay,
                      removable: "",
                      onRemove: $event => (_ctx.removeRelayForAddress(relay)),
                      color: "primary",
                      "text-color": "white"
                    }, {
                      default: _withCtx(() => [
                        _createElementVNode("span", {
                          textContent: _toDisplayString(relay)
                        }, null, 8 /* PROPS */, _hoisted_47)
                      ]),
                      _: 2 /* DYNAMIC */
                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["onRemove"]))
                  }), 128 /* KEYED_FRAGMENT */))
                ]),
                _createElementVNode("div", _hoisted_48, [
                  _createVNode(_component_q_btn, {
                    unelevated: "",
                    color: "primary",
                    disable: _ctx.addressFormDialog.data.domain_id == null || _ctx.addressFormDialog.data.pubkey == null || _ctx.addressFormDialog.data.local_part == null,
                    type: "submit"
                  }, {
                    default: _withCtx(() => [
                      (!_ctx.addressFormDialog.data.id)
                        ? (_openBlock(), _createElementBlock("span", _hoisted_49, "Create identity"))
                        : (_openBlock(), _createElementBlock("span", _hoisted_50, "Update identity"))
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["disable"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey-7",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[115] || (_cache[115] = [
                      _createTextVNode("Cancel", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["onSubmit"])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]),
    _createCommentVNode(" Bulk rankings dialog "),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.rankingFormDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.rankingFormDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl nip5-dialog-card" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_51, [
              _createVNode(_component_q_icon, {
                name: "list_alt",
                size: "sm",
                class: "q-mr-sm text-primary"
              }),
              _cache[117] || (_cache[117] = _createElementVNode("div", { class: "text-h6" }, "Bulk add identifiers", -1 /* CACHED */))
            ]),
            _cache[125] || (_cache[125] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Assign a batch of names to a popularity tier. Tiers drive the popularity-pricing rules you configure per domain. ", -1 /* CACHED */)),
            _createVNode(_component_q_form, {
              onSubmit: _ctx.addDomainRanking,
              class: "q-gutter-md"
            }, {
              default: _withCtx(() => [
                _createCommentVNode(" Step 1: pick tier "),
                _createElementVNode("div", null, [
                  _cache[118] || (_cache[118] = _createElementVNode("div", { class: "text-caption text-weight-medium q-mb-xs" }, " 1. Pick a tier ", -1 /* CACHED */)),
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    "emit-value": "",
                    "map-options": "",
                    modelValue: _ctx.rankingFormDialog.data.bucket,
                    "onUpdate:modelValue": $event => ((_ctx.rankingFormDialog.data.bucket) = $event),
                    options: _ctx.domainRankingAllOptions,
                    label: "Ranking tier",
                    hint: "Identifiers below get this tier. Used by popularity-based pricing."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
                ]),
                _createCommentVNode(" Step 2: paste identifiers "),
                _createElementVNode("div", null, [
                  _createElementVNode("div", _hoisted_52, [
                    _cache[119] || (_cache[119] = _createElementVNode("div", { class: "col text-caption text-weight-medium" }, " 2. Paste identifiers ", -1 /* CACHED */)),
                    _createVNode(_component_q_btn, {
                      flat: "",
                      dense: "",
                      size: "sm",
                      color: "grey-7",
                      icon: "content_paste",
                      label: "Paste",
                      onClick: _ctx.pasteBulkIdentifiers
                    }, null, 8 /* PROPS */, ["onClick"]),
                    (_ctx.rankingFormDialog.data.identifiers)
                      ? (_openBlock(), _createBlock(_component_q_btn, {
                          key: 0,
                          flat: "",
                          dense: "",
                          size: "sm",
                          color: "grey-7",
                          icon: "clear",
                          label: "Clear",
                          onClick: _ctx.clearBulkIdentifiers
                        }, null, 8 /* PROPS */, ["onClick"]))
                      : _createCommentVNode("v-if", true)
                  ]),
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    type: "textarea",
                    rows: "8",
                    modelValue: _ctx.rankingFormDialog.data.identifiers,
                    "onUpdate:modelValue": $event => ((_ctx.rankingFormDialog.data.identifiers) = $event),
                    placeholder: "alice\nbob\nsatoshi",
                    hint: "One identifier per line. Case-insensitive; duplicates are removed."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                  (_ctx.rankingFormDialog.data.identifiers)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_53, [
                        _createElementVNode("div", _hoisted_54, [
                          _createVNode(_component_q_chip, {
                            dense: "",
                            outline: "",
                            icon: "numbers"
                          }, {
                            default: _withCtx(() => [
                              _createElementVNode("span", {
                                textContent: _toDisplayString(_ctx.bulkIdentifierStats.unique + ' unique')
                              }, null, 8 /* PROPS */, _hoisted_55)
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        (_ctx.bulkIdentifierStats.duplicates > 0)
                          ? (_openBlock(), _createElementBlock("div", _hoisted_56, [
                              _createVNode(_component_q_chip, {
                                dense: "",
                                outline: "",
                                color: "warning",
                                icon: "content_copy"
                              }, {
                                default: _withCtx(() => [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.bulkIdentifierStats.duplicates + ' duplicate' + (_ctx.bulkIdentifierStats.duplicates === 1 ? '' : 's') + ' ignored')
                                  }, null, 8 /* PROPS */, _hoisted_57)
                                ]),
                                _: 1 /* STABLE */
                              })
                            ]))
                          : _createCommentVNode("v-if", true)
                      ]))
                    : _createCommentVNode("v-if", true)
                ]),
                (_ctx.bulkIdentifierStats.unique > 0)
                  ? (_openBlock(), _createBlock(_component_q_banner, {
                      key: 0,
                      rounded: "",
                      dense: "",
                      class: "nip5-banner-warning"
                    }, {
                      avatar: _withCtx(() => [
                        _createVNode(_component_q_icon, { name: "warning" })
                      ]),
                      default: _withCtx(() => [
                        _createElementVNode("div", _hoisted_58, [
                          _cache[120] || (_cache[120] = _createTextVNode(" This will set ", -1 /* CACHED */)),
                          _createElementVNode("strong", {
                            textContent: _toDisplayString(_ctx.bulkIdentifierStats.unique)
                          }, null, 8 /* PROPS */, _hoisted_59),
                          _cache[121] || (_cache[121] = _createTextVNode(" identifier", -1 /* CACHED */)),
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.bulkIdentifierStats.unique === 1 ? '' : 's')
                          }, null, 8 /* PROPS */, _hoisted_60),
                          _cache[122] || (_cache[122] = _createTextVNode(" to tier ", -1 /* CACHED */)),
                          _createElementVNode("strong", {
                            textContent: _toDisplayString(_ctx.rankLabel(_ctx.rankingFormDialog.data.bucket))
                          }, null, 8 /* PROPS */, _hoisted_61),
                          _cache[123] || (_cache[123] = _createTextVNode(", overwriting any existing assignment for them. ", -1 /* CACHED */))
                        ])
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("div", _hoisted_62, [
                  _createVNode(_component_q_btn, {
                    unelevated: "",
                    color: "primary",
                    type: "submit",
                    icon: "save",
                    label: "Save tier",
                    disable: !_ctx.bulkIdentifierStats.unique
                  }, null, 8 /* PROPS */, ["disable"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey-7",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[124] || (_cache[124] = [
                      _createTextVNode("Cancel", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["onSubmit"])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createCommentVNode(" Manage single identifier dialog "),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.identifierFormDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.identifierFormDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl nip5-dialog-card" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_63, [
              _createVNode(_component_q_icon, {
                name: "search",
                size: "sm",
                class: "q-mr-sm text-primary"
              }),
              _cache[126] || (_cache[126] = _createElementVNode("div", { class: "text-h6" }, "Manage identifier ranking", -1 /* CACHED */))
            ]),
            _cache[134] || (_cache[134] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Look up one identifier to see which popularity tier it belongs to, and move it to a different tier if needed. ", -1 /* CACHED */)),
            _createVNode(_component_q_form, {
              onSubmit: _withModifiers(_ctx.searchIdentifier, ["prevent"]),
              class: "q-gutter-md"
            }, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_64, [
                  _createElementVNode("div", _hoisted_65, [
                    _createVNode(_component_q_input, {
                      filled: "",
                      dense: "",
                      autofocus: "",
                      modelValue: _ctx.identifierFormDialog.data.searchText,
                      "onUpdate:modelValue": $event => ((_ctx.identifierFormDialog.data.searchText) = $event),
                      modelModifiers: { trim: true },
                      label: "Identifier",
                      placeholder: "e.g. alice",
                      hint: "Exact name, case-insensitive",
                      onKeydown: _withKeys(_withModifiers(_ctx.searchIdentifier, ["prevent"]), ["enter"])
                    }, {
                      prepend: _withCtx(() => [
                        _createVNode(_component_q_icon, { name: "alternate_email" })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onKeydown"])
                  ]),
                  _createElementVNode("div", _hoisted_66, [
                    _createVNode(_component_q_btn, {
                      onClick: _ctx.searchIdentifier,
                      type: "submit",
                      unelevated: "",
                      color: "primary",
                      icon: "search",
                      label: "Look up",
                      loading: _ctx.identifierFormDialog.searching,
                      disable: !_ctx.identifierFormDialog.data.searchText
                    }, null, 8 /* PROPS */, ["onClick", "loading", "disable"])
                  ])
                ]),
                _createCommentVNode(" Idle state "),
                (!_ctx.identifierFormDialog.searched && !_ctx.identifierFormDialog.searching)
                  ? (_openBlock(), _createElementBlock("div", _hoisted_67, [
                      _createVNode(_component_q_icon, {
                        name: "search",
                        size: "32px",
                        color: "grey-5"
                      }),
                      _cache[127] || (_cache[127] = _createElementVNode("div", { class: "text-subtitle2 q-mt-sm" }, "Look up an identifier", -1 /* CACHED */)),
                      _cache[128] || (_cache[128] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " Type a name above and press Enter to see its current tier. ", -1 /* CACHED */))
                    ]))
                  : _createCommentVNode("v-if", true),
                _createCommentVNode(" Not found state "),
                (_ctx.identifierFormDialog.notFound)
                  ? (_openBlock(), _createBlock(_component_q_banner, {
                      key: 1,
                      rounded: "",
                      dense: "",
                      class: "nip5-banner-warning"
                    }, {
                      avatar: _withCtx(() => [
                        _createVNode(_component_q_icon, { name: "search_off" })
                      ]),
                      default: _withCtx(() => [
                        _createElementVNode("div", _hoisted_68, [
                          _cache[129] || (_cache[129] = _createTextVNode(" No identifier matches ", -1 /* CACHED */)),
                          _createElementVNode("strong", {
                            class: "text-monospace",
                            textContent: _toDisplayString('"' + _ctx.identifierFormDialog.data.searchText + '"')
                          }, null, 8 /* PROPS */, _hoisted_69),
                          _cache[130] || (_cache[130] = _createTextVNode(". Add it via ", -1 /* CACHED */)),
                          _cache[131] || (_cache[131] = _createElementVNode("em", null, "Bulk add identifiers", -1 /* CACHED */)),
                          _cache[132] || (_cache[132] = _createTextVNode(" or try a different spelling. ", -1 /* CACHED */))
                        ])
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                _createCommentVNode(" Found state "),
                (_ctx.identifierFormDialog.data.identifier)
                  ? (_openBlock(), _createBlock(_component_q_card, {
                      key: 2,
                      flat: "",
                      bordered: "",
                      class: "nip5-surface-soft q-pa-md"
                    }, {
                      default: _withCtx(() => [
                        _createElementVNode("div", _hoisted_70, [
                          _createVNode(_component_q_icon, {
                            name: "check_circle",
                            color: "positive",
                            class: "q-mr-sm"
                          }),
                          _createElementVNode("div", _hoisted_71, [
                            _createElementVNode("div", {
                              class: "text-monospace text-body1",
                              textContent: _toDisplayString(_ctx.identifierFormDialog.data.identifier.name)
                            }, null, 8 /* PROPS */, _hoisted_72),
                            _createElementVNode("div", _hoisted_73, [
                              _cache[133] || (_cache[133] = _createTextVNode(" Currently in tier ", -1 /* CACHED */)),
                              _createElementVNode("strong", {
                                textContent: _toDisplayString(_ctx.rankLabel(_ctx.identifierFormDialog.originalRank))
                              }, null, 8 /* PROPS */, _hoisted_74)
                            ])
                          ])
                        ]),
                        _createVNode(_component_q_select, {
                          filled: "",
                          dense: "",
                          "emit-value": "",
                          "map-options": "",
                          modelValue: _ctx.identifierFormDialog.data.identifier.rank,
                          "onUpdate:modelValue": $event => ((_ctx.identifierFormDialog.data.identifier.rank) = $event),
                          options: _ctx.domainRankingAllOptions,
                          label: "Move to tier",
                          hint: "Changing the tier affects popularity-based pricing on every domain."
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                        _createElementVNode("div", _hoisted_75, [
                          _createVNode(_component_q_btn, {
                            onClick: _ctx.updateIdentifier,
                            unelevated: "",
                            color: "primary",
                            icon: "save",
                            label: "Save new tier",
                            disable: _ctx.identifierFormDialog.data.identifier.rank === _ctx.identifierFormDialog.originalRank
                          }, null, 8 /* PROPS */, ["onClick", "disable"]),
                          _createVNode(_component_q_space),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            color: "grey-7",
                            icon: "restart_alt",
                            label: "Reset",
                            disable: _ctx.identifierFormDialog.data.identifier.rank === _ctx.identifierFormDialog.originalRank,
                            onClick: $event => (_ctx.identifierFormDialog.data.identifier.rank = _ctx.identifierFormDialog.originalRank)
                          }, null, 8 /* PROPS */, ["disable", "onClick"])
                        ])
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                _createElementVNode("div", _hoisted_76, [
                  _createVNode(_component_q_space),
                  _withDirectives(_createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey-7",
                    label: "Close"
                  }, null, 512 /* NEED_PATCH */), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["onSubmit"])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createCommentVNode(" Settings dialog "),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.settingsFormDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.show) = $event),
      position: "top",
      onHide: _ctx.fetchSettings
    }, {
      default: _withCtx(() => [
        (_ctx.settingsFormDialog.show)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg q-pt-xl nip5-dialog-card"
            }, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_77, [
                  _createVNode(_component_q_icon, {
                    name: "settings",
                    size: "sm",
                    class: "q-mr-sm text-primary"
                  }),
                  _cache[135] || (_cache[135] = _createElementVNode("div", { class: "text-h6" }, "Extension settings", -1 /* CACHED */))
                ]),
                _cache[141] || (_cache[141] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Global settings that apply across every domain in this extension. ", -1 /* CACHED */)),
                _createVNode(_component_q_form, {
                  onSubmit: _ctx.updateSettings,
                  class: "q-gutter-md"
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_expansion_item, {
                      "default-opened": "",
                      icon: "trending_up",
                      label: "Popularity ranking (Cloudflare)",
                      "header-class": "text-weight-medium"
                    }, {
                      header: _withCtx(() => [
                        _createVNode(_component_q_item_section, { avatar: "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_icon, { name: "trending_up" })
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_item_section, null, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                              default: _withCtx(() => [...(_cache[136] || (_cache[136] = [
                                _createTextVNode(" Popularity ranking (Cloudflare) ", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_item_section, { side: "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_chip, {
                              dense: "",
                              outline: !_ctx.cloudflareConfigured,
                              color: _ctx.cloudflareConfigured ? 'positive' : undefined,
                              "text-color": _ctx.cloudflareConfigured ? 'white' : undefined,
                              icon: _ctx.cloudflareConfigured ? 'check' : 'remove'
                            }, {
                              default: _withCtx(() => [
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(_ctx.cloudflareConfigured ? 'Configured' : 'Not set')
                                }, null, 8 /* PROPS */, _hoisted_78)
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["outline", "color", "text-color", "icon"])
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      default: _withCtx(() => [
                        _createVNode(_component_q_card, { flat: "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_card_section, null, {
                              default: _withCtx(() => [
                                _cache[137] || (_cache[137] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-sm" }, " Rankings let you charge more for popular names. Data comes from Cloudflare's public top-domains list and requires a read-only API token. ", -1 /* CACHED */)),
                                _createVNode(_component_q_input, {
                                  filled: "",
                                  dense: "",
                                  modelValue: _ctx.settingsFormDialog.data.cloudflare_access_token,
                                  "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.cloudflare_access_token) = $event),
                                  modelModifiers: { trim: true },
                                  type: _ctx.showCloudflareToken ? 'text' : 'password',
                                  label: "Cloudflare API token",
                                  placeholder: "Read-only access token",
                                  autocomplete: "off"
                                }, {
                                  append: _withCtx(() => [
                                    _createVNode(_component_q_btn, {
                                      flat: "",
                                      dense: "",
                                      round: "",
                                      icon: _ctx.showCloudflareToken ? 'visibility_off' : 'visibility',
                                      onClick: $event => (_ctx.showCloudflareToken = !_ctx.showCloudflareToken)
                                    }, {
                                      default: _withCtx(() => [
                                        _createVNode(_component_q_tooltip, null, {
                                          default: _withCtx(() => [
                                            _createElementVNode("span", {
                                              textContent: _toDisplayString(_ctx.showCloudflareToken ? 'Hide token' : 'Show token')
                                            }, null, 8 /* PROPS */, _hoisted_79)
                                          ]),
                                          _: 1 /* STABLE */
                                        })
                                      ]),
                                      _: 1 /* STABLE */
                                    }, 8 /* PROPS */, ["icon", "onClick"])
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "type"]),
                                _createElementVNode("div", _hoisted_80, [
                                  (_ctx.g.user.admin)
                                    ? (_openBlock(), _createBlock(_component_q_btn_dropdown, {
                                        key: 0,
                                        onClick: $event => (_ctx.refreshDomainRanking(200)),
                                        outline: "",
                                        split: "",
                                        color: "primary",
                                        icon: "refresh",
                                        label: "Refresh top 200",
                                        disable: !_ctx.cloudflareConfigured
                                      }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_list, null, {
                                            default: _withCtx(() => [
                                              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.domainRankingBraketOptions, (bracket) => {
                                                return _withDirectives((_openBlock(), _createBlock(_component_q_item, {
                                                  key: bracket,
                                                  clickable: "",
                                                  onClick: $event => (_ctx.refreshDomainRanking(bracket))
                                                }, {
                                                  default: _withCtx(() => [
                                                    _createVNode(_component_q_item_section, null, {
                                                      default: _withCtx(() => [
                                                        _createVNode(_component_q_item_label, {
                                                          textContent: _toDisplayString('Refresh top ' + bracket.toLocaleString())
                                                        }, null, 8 /* PROPS */, ["textContent"])
                                                      ]),
                                                      _: 2 /* DYNAMIC */
                                                    }, 1024 /* DYNAMIC_SLOTS */)
                                                  ]),
                                                  _: 2 /* DYNAMIC */
                                                }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["onClick"])), [
                                                  [_directive_close_popup]
                                                ])
                                              }), 128 /* KEYED_FRAGMENT */))
                                            ]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      }, 8 /* PROPS */, ["onClick", "disable"]))
                                    : _createCommentVNode("v-if", true),
                                  (!_ctx.cloudflareConfigured)
                                    ? (_openBlock(), _createElementBlock("div", _hoisted_81, " Add a token above to enable refreshing. "))
                                    : _createCommentVNode("v-if", true)
                                ])
                              ]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }),
                    _createVNode(_component_q_expansion_item, {
                      icon: "alternate_email",
                      label: "Lightning Address",
                      "header-class": "text-weight-medium"
                    }, {
                      header: _withCtx(() => [
                        _createVNode(_component_q_item_section, { avatar: "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_icon, { name: "alternate_email" })
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_item_section, null, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_item_label, { class: "text-weight-medium" }, {
                              default: _withCtx(() => [...(_cache[138] || (_cache[138] = [
                                _createTextVNode(" Lightning Address ", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_item_section, { side: "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_chip, {
                              dense: "",
                              outline: !_ctx.lnaddressConfigured,
                              color: _ctx.lnaddressConfigured ? 'positive' : undefined,
                              "text-color": _ctx.lnaddressConfigured ? 'white' : undefined,
                              icon: _ctx.lnaddressConfigured ? 'check' : 'remove'
                            }, {
                              default: _withCtx(() => [
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(_ctx.lnaddressConfigured ? 'Configured' : 'Not set')
                                }, null, 8 /* PROPS */, _hoisted_82)
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["outline", "color", "text-color", "icon"])
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      default: _withCtx(() => [
                        _createVNode(_component_q_card, { flat: "" }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_card_section, null, {
                              default: _withCtx(() => [
                                _cache[139] || (_cache[139] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-sm" }, " Optional: let buyers use their handle as a Lightning Address. Requires an HTTPS endpoint and an admin-level API key. ", -1 /* CACHED */)),
                                _createVNode(_component_q_input, {
                                  filled: "",
                                  dense: "",
                                  class: "q-mb-md",
                                  modelValue: _ctx.settingsFormDialog.data.approved_domain,
                                  "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.approved_domain) = $event),
                                  modelModifiers: { trim: true },
                                  label: "Approved domain ID",
                                  hint: "Only identities on this domain can provision addresses."
                                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                                (_ctx.settingsFormDialog.data.lnaddress_configured)
                                  ? (_openBlock(), _createBlock(_component_q_checkbox, {
                                      key: 0,
                                      modelValue: _ctx.settingsFormDialog.data.clear_lnaddress_api_admin_key,
                                      "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.clear_lnaddress_api_admin_key) = $event),
                                      label: "Remove Lightning address key"
                                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                                  : _createCommentVNode("v-if", true),
                                (_ctx.settingsFormDialog.data.cloudflare_configured)
                                  ? (_openBlock(), _createBlock(_component_q_checkbox, {
                                      key: 1,
                                      modelValue: _ctx.settingsFormDialog.data.clear_cloudflare_access_token,
                                      "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.clear_cloudflare_access_token) = $event),
                                      label: "Remove Cloudflare token"
                                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                                  : _createCommentVNode("v-if", true),
                                _createVNode(_component_q_input, {
                                  filled: "",
                                  dense: "",
                                  class: "q-mb-md",
                                  modelValue: _ctx.settingsFormDialog.data.lnaddress_api_endpoint,
                                  "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.lnaddress_api_endpoint) = $event),
                                  modelModifiers: { trim: true },
                                  label: "Lightning Address API endpoint",
                                  placeholder: "https://nostr.com"
                                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                                _createVNode(_component_q_input, {
                                  filled: "",
                                  dense: "",
                                  modelValue: _ctx.settingsFormDialog.data.lnaddress_api_admin_key,
                                  "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.lnaddress_api_admin_key) = $event),
                                  modelModifiers: { trim: true },
                                  type: _ctx.showLnaddressAdminKey ? 'text' : 'password',
                                  label: "Lightning Address admin key",
                                  hint: "Must belong to an admin user.",
                                  autocomplete: "off"
                                }, {
                                  append: _withCtx(() => [
                                    _createVNode(_component_q_btn, {
                                      flat: "",
                                      dense: "",
                                      round: "",
                                      icon: _ctx.showLnaddressAdminKey ? 'visibility_off' : 'visibility',
                                      onClick: $event => (_ctx.showLnaddressAdminKey = !_ctx.showLnaddressAdminKey)
                                    }, {
                                      default: _withCtx(() => [
                                        _createVNode(_component_q_tooltip, null, {
                                          default: _withCtx(() => [
                                            _createElementVNode("span", {
                                              textContent: _toDisplayString(_ctx.showLnaddressAdminKey ? 'Hide key' : 'Show key')
                                            }, null, 8 /* PROPS */, _hoisted_83)
                                          ]),
                                          _: 1 /* STABLE */
                                        })
                                      ]),
                                      _: 1 /* STABLE */
                                    }, 8 /* PROPS */, ["icon", "onClick"])
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "type"])
                              ]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }),
                    _createElementVNode("div", _hoisted_84, [
                      _createVNode(_component_q_btn, {
                        unelevated: "",
                        color: "primary",
                        type: "submit",
                        label: "Save settings"
                      }),
                      _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                        flat: "",
                        color: "grey-7",
                        class: "q-ml-auto"
                      }, {
                        default: _withCtx(() => [...(_cache[140] || (_cache[140] = [
                          _createTextVNode("Cancel", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })), [
                        [_directive_close_popup]
                      ])
                    ])
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["onSubmit"])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]),
    _createCommentVNode(" NIP-05 lookup tester dialog "),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.lookupDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.lookupDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl nip5-dialog-card" }, {
          default: _withCtx(() => [
            _cache[147] || (_cache[147] = _createElementVNode("div", { class: "text-h6 q-mb-xs" }, "Test NIP-05 lookup", -1 /* CACHED */)),
            _cache[148] || (_cache[148] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, [
              _createTextVNode(" Nostr clients query "),
              _createElementVNode("span", { class: "text-monospace" }, "/.well-known/nostr.json?name=<handle>"),
              _createTextVNode(" on your domain. The bare URL returns an empty feed by design — a name is always required. Enter a handle below to preview the real response. ")
            ], -1 /* CACHED */)),
            _createVNode(_component_q_input, {
              filled: "",
              dense: "",
              modelValue: _ctx.lookupDialog.name,
              "onUpdate:modelValue": $event => ((_ctx.lookupDialog.name) = $event),
              modelModifiers: { trim: true },
              label: "Handle to test",
              placeholder: "yourname",
              autofocus: "",
              onKeydown: _withKeys(_ctx.runLookup, ["enter"])
            }, {
              append: _withCtx(() => [
                _createElementVNode("span", _hoisted_85, [
                  _cache[142] || (_cache[142] = _createTextVNode("@", -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.lookupDialog.domain)
                  }, null, 8 /* PROPS */, _hoisted_86)
                ])
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onKeydown"]),
            (_ctx.lookupDialog.name)
              ? (_openBlock(), _createElementBlock("div", _hoisted_87, [
                  _cache[144] || (_cache[144] = _createElementVNode("div", { class: "text-caption text-grey-7" }, "Request URL", -1 /* CACHED */)),
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    readonly: "",
                    "model-value": _ctx.lookupUrl,
                    class: "text-monospace q-mt-xs"
                  }, {
                    append: _withCtx(() => [
                      _createVNode(_component_q_btn, {
                        flat: "",
                        dense: "",
                        round: "",
                        icon: "content_copy",
                        onClick: $event => (_ctx.copyText(_ctx.lookupUrl, 'URL copied'))
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_tooltip, null, {
                            default: _withCtx(() => [...(_cache[143] || (_cache[143] = [
                              _createTextVNode("Copy URL", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["onClick"])
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["model-value"])
                ]))
              : _createCommentVNode("v-if", true),
            _createElementVNode("div", _hoisted_88, [
              _createVNode(_component_q_btn, {
                unelevated: "",
                color: "primary",
                icon: "search",
                label: "Run lookup",
                disable: !_ctx.lookupDialog.name,
                onClick: _ctx.runLookup
              }, null, 8 /* PROPS */, ["disable", "onClick"]),
              (_ctx.lookupDialog.name)
                ? (_openBlock(), _createBlock(_component_q_btn, {
                    key: 0,
                    outline: "",
                    color: "primary",
                    icon: "open_in_new",
                    label: "Open in new tab",
                    onClick: $event => (_ctx.open(_ctx.lookupUrl))
                  }, null, 8 /* PROPS */, ["onClick"]))
                : _createCommentVNode("v-if", true),
              _createVNode(_component_q_space),
              _withDirectives(_createVNode(_component_q_btn, {
                flat: "",
                color: "grey-7",
                label: "Close"
              }, null, 512 /* NEED_PATCH */), [
                [_directive_close_popup]
              ])
            ]),
            (_ctx.lookupDialog.result)
              ? (_openBlock(), _createElementBlock("div", _hoisted_89, [
                  _createElementVNode("div", _hoisted_90, [
                    _cache[145] || (_cache[145] = _createElementVNode("div", { class: "text-caption text-grey-7" }, "Response", -1 /* CACHED */)),
                    _createVNode(_component_q_space),
                    _createVNode(_component_q_chip, {
                      dense: "",
                      color: _ctx.lookupDialog.match ? 'positive' : 'warning',
                      "text-color": "white"
                    }, {
                      default: _withCtx(() => [
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.lookupDialog.match ? 'Handle resolved' : 'No mapping found')
                        }, null, 8 /* PROPS */, _hoisted_91)
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["color"])
                  ]),
                  _createElementVNode("pre", {
                    class: "nip5-code-block q-pa-md rounded-borders q-mt-xs",
                    style: {"overflow-x":"auto","font-size":"12px"},
                    textContent: _toDisplayString(_ctx.lookupDialog.result)
                  }, null, 8 /* PROPS */, _hoisted_92),
                  (!_ctx.lookupDialog.match)
                    ? (_openBlock(), _createElementBlock("div", _hoisted_93, [...(_cache[146] || (_cache[146] = [
                        _createTextVNode(" An empty ", -1 /* CACHED */),
                        _createElementVNode("span", { class: "text-monospace" }, "names", -1 /* CACHED */),
                        _createTextVNode(" object usually means the handle has not been sold yet, or the address is not active. ", -1 /* CACHED */)
                      ]))]))
                    : _createCommentVNode("v-if", true)
                ]))
              : _createCommentVNode("v-if", true)
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createCommentVNode(" Reimburse QR dialog "),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.qrCodeDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.qrCodeDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card text-center" }, {
          default: _withCtx(() => [
            _cache[149] || (_cache[149] = _createElementVNode("div", { class: "text-subtitle2 q-mb-sm" }, "Refund invoice", -1 /* CACHED */)),
            _createElementVNode("a", {
              class: "text-secondary",
              onClick: $event => (_ctx.copyText(_ctx.qrCodeDialog.data.payment_request))
            }, [
              _createVNode(_component_q_responsive, {
                ratio: 1,
                class: "q-mx-xs"
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_qrcode_vue, {
                    size: 280,
                    margin: 4,
                    level: "M",
                    value: _ctx.qrCodeDialog.data.payment_request
                  }, null, 8 /* PROPS */, ["value"])
                ]),
                _: 1 /* STABLE */
              })
            ], 8 /* PROPS */, _hoisted_94),
            _cache[150] || (_cache[150] = _createElementVNode("br", null, null, -1 /* CACHED */)),
            _createVNode(_component_q_btn, {
              outline: "",
              color: "primary",
              icon: "content_copy",
              label: "Copy invoice",
              onClick: $event => (_ctx.copyText('lightning:' + _ctx.qrCodeDialog.data.payment_request, 'Invoice copied'))
            }, null, 8 /* PROPS */, ["onClick"])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ]))
}
})()
const domainView = (()=>{
const { createCommentVNode: _createCommentVNode, resolveComponent: _resolveComponent, createVNode: _createVNode, withCtx: _withCtx, toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, createTextVNode: _createTextVNode, openBlock: _openBlock, createBlock: _createBlock, createElementBlock: _createElementBlock, renderList: _renderList, Fragment: _Fragment } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md q-pa-md" }
const _hoisted_2 = { class: "col-12 col-lg-8" }
const _hoisted_3 = { class: "row items-center q-col-gutter-sm" }
const _hoisted_4 = { class: "col-12 col-sm" }
const _hoisted_5 = ["textContent"]
const _hoisted_6 = { class: "col-12 col-sm-auto" }
const _hoisted_7 = { class: "row q-col-gutter-sm" }
const _hoisted_8 = { class: "col-12 col-sm-auto" }
const _hoisted_9 = { class: "col-12 col-sm-auto" }
const _hoisted_10 = { class: "row q-col-gutter-md" }
const _hoisted_11 = { class: "col-12 col-md-6" }
const _hoisted_12 = { class: "col-12 col-md-6" }
const _hoisted_13 = { class: "col-12 col-md-6" }
const _hoisted_14 = { class: "col-12 col-md-6" }
const _hoisted_15 = ["textContent"]
const _hoisted_16 = { class: "nip5-surface-soft q-pa-md rounded-borders q-mt-sm" }
const _hoisted_17 = { class: "nip5-formula" }
const _hoisted_18 = { class: "nip5-formula__step" }
const _hoisted_19 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_20 = { class: "nip5-formula__step" }
const _hoisted_21 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_22 = { class: "nip5-formula__step" }
const _hoisted_23 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_24 = { class: "nip5-formula__step" }
const _hoisted_25 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_26 = { class: "nip5-formula__step nip5-formula__step--total" }
const _hoisted_27 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_28 = { class: "row q-col-gutter-md" }
const _hoisted_29 = { class: "col-12 col-md-6" }
const _hoisted_30 = { class: "row items-center no-wrap q-mb-sm" }
const _hoisted_31 = ["textContent"]
const _hoisted_32 = {
  key: 0,
  class: "nip5-empty-state q-mb-sm"
}
const _hoisted_33 = { class: "row q-gutter-sm justify-center" }
const _hoisted_34 = { class: "col-12 col-sm" }
const _hoisted_35 = { class: "col-12 col-sm" }
const _hoisted_36 = { class: "col-auto" }
const _hoisted_37 = { class: "col-12 col-md-6" }
const _hoisted_38 = { class: "row items-center no-wrap q-mb-sm" }
const _hoisted_39 = ["textContent"]
const _hoisted_40 = { class: "text-caption text-grey-7 q-mb-md" }
const _hoisted_41 = {
  key: 0,
  class: "nip5-empty-state q-mb-sm"
}
const _hoisted_42 = { class: "col-12 col-sm" }
const _hoisted_43 = { class: "col-12 col-sm" }
const _hoisted_44 = { class: "col-auto" }
const _hoisted_45 = { class: "col-12" }
const _hoisted_46 = { class: "row items-center no-wrap q-mb-sm" }
const _hoisted_47 = ["textContent"]
const _hoisted_48 = {
  key: 0,
  class: "nip5-empty-state q-mb-sm"
}
const _hoisted_49 = { class: "row items-center q-mb-sm q-gutter-x-xs" }
const _hoisted_50 = { class: "col text-caption text-grey-7" }
const _hoisted_51 = ["textContent"]
const _hoisted_52 = { class: "row q-col-gutter-sm q-mb-sm" }
const _hoisted_53 = { class: "col-12 col-md-4" }
const _hoisted_54 = { class: "col-6 col-md-4" }
const _hoisted_55 = { class: "col-6 col-md-4" }
const _hoisted_56 = { class: "col-12 col-lg-4" }
const _hoisted_57 = { class: "text-grey-7 text-caption" }
const _hoisted_58 = ["textContent"]
const _hoisted_59 = ["textContent"]
const _hoisted_60 = ["textContent"]
const _hoisted_61 = ["textContent"]
const _hoisted_62 = ["textContent"]
const _hoisted_63 = { class: "fixed-bottom nip5-bottom" }
const _hoisted_64 = { class: "nip5-save-bar full-width" }
const _hoisted_65 = { class: "row items-center q-col-gutter-sm q-px-md q-py-sm" }
const _hoisted_66 = { class: "col text-caption text-grey-7" }
const _hoisted_67 = { class: "col-auto" }

return function render(_ctx, _cache) {
  const _component_q_breadcrumbs_el = _resolveComponent("q-breadcrumbs-el")
  const _component_q_breadcrumbs = _resolveComponent("q-breadcrumbs")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_checkbox = _resolveComponent("q-checkbox")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_chip = _resolveComponent("q-chip")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_list = _resolveComponent("q-list")

  return (_openBlock(), _createElementBlock(_Fragment, null, [
    _createElementVNode("div", _hoisted_1, [
      _createCommentVNode(" Main column "),
      _createElementVNode("div", _hoisted_2, [
        _createCommentVNode(" Breadcrumb "),
        _createVNode(_component_q_breadcrumbs, {
          class: "text-grey-7 q-mb-sm",
          separator: "›"
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_breadcrumbs_el, {
              icon: "dashboard",
              label: "Dashboard",
              onClick: $event => (_ctx.open('/ext/nostrnames'))
            }, null, 8 /* PROPS */, ["onClick"]),
            _createVNode(_component_q_breadcrumbs_el, {
              label: _ctx.domainForm.data.domain
            }, null, 8 /* PROPS */, ["label"])
          ]),
          _: 1 /* STABLE */
        }),
        _createCommentVNode(" Page header "),
        _createVNode(_component_q_card, { class: "q-pa-md" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_3, [
              _createElementVNode("div", _hoisted_4, [
                _createElementVNode("div", {
                  class: "text-h6",
                  textContent: _toDisplayString(_ctx.domainForm.data.domain)
                }, null, 8 /* PROPS */, _hoisted_5),
                _cache[0] || (_cache[0] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " Configure pricing, limits, and promotions for this domain. ", -1 /* CACHED */))
              ]),
              _createElementVNode("div", _hoisted_6, [
                _createElementVNode("div", _hoisted_7, [
                  _createElementVNode("div", _hoisted_8, [
                    _createVNode(_component_q_btn, {
                      flat: "",
                      color: "grey-7",
                      icon: "content_copy",
                      label: "Copy signup link",
                      class: "full-width",
                      onClick: _ctx.copySignupLink
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_tooltip, null, {
                          default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                            _createTextVNode("Copy the public signup URL to share with buyers", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["onClick"])
                  ]),
                  _createElementVNode("div", _hoisted_9, [
                    _createVNode(_component_q_btn, {
                      flat: "",
                      color: "grey-7",
                      icon: "open_in_new",
                      label: "Open signup page",
                      class: "full-width",
                      onClick: $event => (_ctx.open('/ext/nostrnames/signup/' + _ctx.domainForm.data.id))
                    }, null, 8 /* PROPS */, ["onClick"])
                  ])
                ])
              ])
            ])
          ]),
          _: 1 /* STABLE */
        }),
        _createCommentVNode(" Section: Basics "),
        _createVNode(_component_q_card, { class: "q-pa-lg q-mt-md" }, {
          default: _withCtx(() => [
            _cache[3] || (_cache[3] = _createElementVNode("div", { class: "text-subtitle1 q-mb-xs" }, "Domain basics", -1 /* CACHED */)),
            _cache[4] || (_cache[4] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Wallet and currency apply to every sale on this domain. The base price is what a standard name costs per year. ", -1 /* CACHED */)),
            _createElementVNode("div", _hoisted_10, [
              _createElementVNode("div", _hoisted_11, [
                _createVNode(_component_q_input, {
                  readonly: "",
                  filled: "",
                  dense: "",
                  modelValue: _ctx.domainForm.data.domain,
                  "onUpdate:modelValue": $event => ((_ctx.domainForm.data.domain) = $event),
                  modelModifiers: { trim: true },
                  label: "Domain"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
              ]),
              _createElementVNode("div", _hoisted_12, [
                _createVNode(_component_q_select, {
                  filled: "",
                  dense: "",
                  "emit-value": "",
                  "map-options": "",
                  modelValue: _ctx.domainForm.data.currency,
                  "onUpdate:modelValue": $event => ((_ctx.domainForm.data.currency) = $event),
                  options: _ctx.currencyOptions,
                  label: "Currency"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
              ]),
              _createElementVNode("div", _hoisted_13, [
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.domainForm.data.cost,
                  "onUpdate:modelValue": $event => ((_ctx.domainForm.data.cost) = $event),
                  type: "number",
                  min: "0",
                  step: "any",
                  label: "Base price per year",
                  hint: "What a standard name costs. Premium pricing below adds on top."
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
              ]),
              _createElementVNode("div", _hoisted_14, [
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.domainForm.data.cost_extra.max_years,
                  "onUpdate:modelValue": $event => ((_ctx.domainForm.data.cost_extra.max_years) = $event),
                  type: "number",
                  min: "1",
                  step: "1",
                  label: "Maximum years per purchase",
                  hint: "Buyers can register for up to this many years at once."
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
              ])
            ]),
            _createVNode(_component_q_expansion_item, {
              class: "q-mt-md",
              icon: "admin_panel_settings",
              label: "Advanced",
              "header-class": "text-grey-7"
            }, {
              default: _withCtx(() => [
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  class: "q-mt-sm",
                  modelValue: _ctx.domainForm.data.cost_extra.transfer_secret,
                  "onUpdate:modelValue": $event => ((_ctx.domainForm.data.cost_extra.transfer_secret) = $event),
                  type: "password",
                  disable: !_ctx.domainForm.unlockTransferSecret,
                  label: "Transfer secret",
                  hint: "Leave blank to keep your current secret. Changing it invalidates issued transfer codes."
                }, {
                  after: _withCtx(() => [
                    _createVNode(_component_q_btn, {
                      flat: "",
                      dense: "",
                      round: "",
                      icon: _ctx.domainForm.unlockTransferSecret ? 'lock_open' : 'lock',
                      onClick: $event => (_ctx.domainForm.unlockTransferSecret = !_ctx.domainForm.unlockTransferSecret)
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_tooltip, null, {
                          default: _withCtx(() => [
                            _createElementVNode("span", {
                              textContent: _toDisplayString(_ctx.domainForm.unlockTransferSecret ? 'Lock field' : 'Unlock to edit')
                            }, null, 8 /* PROPS */, _hoisted_15)
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["icon", "onClick"])
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "disable"]),
                (_ctx.domainForm.data.cost_extra.transfers_enabled)
                  ? (_openBlock(), _createBlock(_component_q_checkbox, {
                      key: 0,
                      modelValue: _ctx.domainForm.data.cost_extra.disable_transfers,
                      "onUpdate:modelValue": $event => ((_ctx.domainForm.data.cost_extra.disable_transfers) = $event),
                      label: "Disable transfers"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                  : _createCommentVNode("v-if", true),
                _createVNode(_component_q_btn, {
                  outline: "",
                  color: "primary",
                  icon: "payments",
                  class: "q-mt-md",
                  label: "Approve referral payouts",
                  onClick: _ctx.authorizeRewards
                }, null, 8 /* PROPS */, ["onClick"]),
                _cache[2] || (_cache[2] = _createElementVNode("p", { class: "text-caption" }, " Approve a limit on the domain wallet before enabling referral bonuses. Receiving wallets belong to other users. ", -1 /* CACHED */))
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }),
        _createCommentVNode(" Section: Pricing strategies "),
        _createVNode(_component_q_card, { class: "q-pa-lg q-mt-md" }, {
          default: _withCtx(() => [
            _cache[38] || (_cache[38] = _createElementVNode("div", { class: "row items-center no-wrap q-mb-md" }, [
              _createElementVNode("div", { class: "col" }, [
                _createElementVNode("div", { class: "text-subtitle1" }, "Pricing strategies"),
                _createElementVNode("div", { class: "text-caption text-grey-7" }, " Combine any of the three rules below. Base price applies to everything else. ")
              ])
            ], -1 /* CACHED */)),
            _createCommentVNode(" How pricing is calculated — collapsed by default, dense trigger "),
            _createVNode(_component_q_expansion_item, {
              dense: "",
              icon: "calculate",
              label: "How pricing is calculated",
              "header-class": "text-caption text-grey-8",
              class: "q-mb-md"
            }, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_16, [
                  _createElementVNode("div", _hoisted_17, [
                    _createElementVNode("div", _hoisted_18, [
                      _createElementVNode("div", _hoisted_19, [
                        _createVNode(_component_q_icon, {
                          name: "payments",
                          size: "xs",
                          class: "q-mr-xs"
                        }),
                        _cache[5] || (_cache[5] = _createElementVNode("span", { class: "text-weight-medium" }, "Base", -1 /* CACHED */))
                      ]),
                      _cache[6] || (_cache[6] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " Per-year price from domain basics. ", -1 /* CACHED */))
                    ]),
                    _cache[15] || (_cache[15] = _createElementVNode("div", { class: "nip5-formula__op" }, "→", -1 /* CACHED */)),
                    _createElementVNode("div", _hoisted_20, [
                      _createElementVNode("div", _hoisted_21, [
                        _createVNode(_component_q_icon, {
                          name: "emoji_events",
                          size: "xs",
                          class: "q-mr-xs"
                        }),
                        _cache[7] || (_cache[7] = _createElementVNode("span", { class: "text-weight-medium" }, "Highest premium", -1 /* CACHED */))
                      ]),
                      _cache[8] || (_cache[8] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " Length or popularity, whichever is higher. ", -1 /* CACHED */))
                    ]),
                    _cache[16] || (_cache[16] = _createElementVNode("div", { class: "nip5-formula__op" }, "×", -1 /* CACHED */)),
                    _createElementVNode("div", _hoisted_22, [
                      _createElementVNode("div", _hoisted_23, [
                        _createVNode(_component_q_icon, {
                          name: "schedule",
                          size: "xs",
                          class: "q-mr-xs"
                        }),
                        _cache[9] || (_cache[9] = _createElementVNode("span", { class: "text-weight-medium" }, "Years", -1 /* CACHED */))
                      ]),
                      _cache[10] || (_cache[10] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " Multiplied by the buyer's selected duration. ", -1 /* CACHED */))
                    ]),
                    _cache[17] || (_cache[17] = _createElementVNode("div", { class: "nip5-formula__op" }, "−", -1 /* CACHED */)),
                    _createElementVNode("div", _hoisted_24, [
                      _createElementVNode("div", _hoisted_25, [
                        _createVNode(_component_q_icon, {
                          name: "local_offer",
                          size: "xs",
                          class: "q-mr-xs"
                        }),
                        _cache[11] || (_cache[11] = _createElementVNode("span", { class: "text-weight-medium" }, "Promo", -1 /* CACHED */))
                      ]),
                      _cache[12] || (_cache[12] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " Promo-code discount applied last. ", -1 /* CACHED */))
                    ]),
                    _cache[18] || (_cache[18] = _createElementVNode("div", { class: "nip5-formula__op" }, "=", -1 /* CACHED */)),
                    _createElementVNode("div", _hoisted_26, [
                      _createElementVNode("div", _hoisted_27, [
                        _createVNode(_component_q_icon, {
                          name: "receipt_long",
                          size: "xs",
                          class: "q-mr-xs"
                        }),
                        _cache[13] || (_cache[13] = _createElementVNode("span", { class: "text-weight-medium text-primary" }, "Total", -1 /* CACHED */))
                      ]),
                      _cache[14] || (_cache[14] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " Shown in the live preview on the right. ", -1 /* CACHED */))
                    ])
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }),
            _createElementVNode("div", _hoisted_28, [
              _createCommentVNode(" Card A: Length-based "),
              _createElementVNode("div", _hoisted_29, [
                _createVNode(_component_q_card, {
                  id: "strategy-length",
                  flat: "",
                  bordered: "",
                  class: "full-height q-pa-md"
                }, {
                  default: _withCtx(() => [
                    _createElementVNode("div", _hoisted_30, [
                      _createVNode(_component_q_icon, {
                        name: "straighten",
                        size: "sm",
                        class: "q-mr-sm text-primary"
                      }),
                      _cache[19] || (_cache[19] = _createElementVNode("div", { class: "col" }, [
                        _createElementVNode("div", { class: "text-subtitle2" }, "Length-based pricing")
                      ], -1 /* CACHED */)),
                      _createVNode(_component_q_chip, {
                        dense: "",
                        outline: !_ctx.hasCharCountRules,
                        color: _ctx.hasCharCountRules ? 'primary' : undefined,
                        "text-color": _ctx.hasCharCountRules ? 'white' : undefined
                      }, {
                        default: _withCtx(() => [
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.hasCharCountRules ? 'Active' : 'Inactive')
                          }, null, 8 /* PROPS */, _hoisted_31)
                        ]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["outline", "color", "text-color"])
                    ]),
                    _cache[24] || (_cache[24] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Charge more for short, memorable names. For example, three-letter handles can cost more than ten-letter ones. ", -1 /* CACHED */)),
                    (!_ctx.hasCharCountRules)
                      ? (_openBlock(), _createElementBlock("div", _hoisted_32, [
                          _createVNode(_component_q_icon, {
                            name: "straighten",
                            size: "32px",
                            color: "grey-5"
                          }),
                          _cache[21] || (_cache[21] = _createElementVNode("div", { class: "text-subtitle2 q-mt-sm" }, "No length brackets yet", -1 /* CACHED */)),
                          _cache[22] || (_cache[22] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Add brackets to charge premium rates for short handles. ", -1 /* CACHED */)),
                          _createElementVNode("div", _hoisted_33, [
                            _createVNode(_component_q_btn, {
                              unelevated: "",
                              color: "primary",
                              icon: "auto_awesome",
                              label: "Use common presets",
                              size: "sm",
                              onClick: _ctx.insertLengthPresets
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_tooltip, null, {
                                  default: _withCtx(() => [...(_cache[20] || (_cache[20] = [
                                    _createTextVNode(" Adds ≤3, ≤4, ≤6 brackets at 8×, 4×, 2× the base price. ", -1 /* CACHED */)
                                  ]))]),
                                  _: 1 /* STABLE */
                                })
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"]),
                            _createVNode(_component_q_btn, {
                              outline: "",
                              color: "primary",
                              icon: "add",
                              label: "Add bracket",
                              size: "sm",
                              onClick: _ctx.addCharCountCost
                            }, null, 8 /* PROPS */, ["onClick"])
                          ])
                        ]))
                      : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.domainForm.data.cost_extra.char_count_cost, (item, index) => {
                            return (_openBlock(), _createElementBlock("div", {
                              key: 'cc' + index,
                              class: "row q-col-gutter-sm q-mb-sm items-end"
                            }, [
                              _createElementVNode("div", _hoisted_34, [
                                _createVNode(_component_q_input, {
                                  filled: "",
                                  dense: "",
                                  modelValue: item.bracket,
                                  "onUpdate:modelValue": $event => ((item.bracket) = $event),
                                  modelModifiers: { number: true },
                                  type: "number",
                                  min: "1",
                                  step: "1",
                                  label: "Up to N chars",
                                  onBlur: _ctx.sortCharCountCosts
                                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onBlur"])
                              ]),
                              _createElementVNode("div", _hoisted_35, [
                                _createVNode(_component_q_input, {
                                  filled: "",
                                  dense: "",
                                  modelValue: item.amount,
                                  "onUpdate:modelValue": $event => ((item.amount) = $event),
                                  modelModifiers: { number: true },
                                  type: "number",
                                  min: "0",
                                  step: "any",
                                  label: "Price / year"
                                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                              ]),
                              _createElementVNode("div", _hoisted_36, [
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  icon: "delete",
                                  color: "grey-7",
                                  onClick: $event => (_ctx.removeCharCountCost(index))
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[23] || (_cache[23] = [
                                        _createTextVNode("Remove bracket", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["onClick"])
                              ])
                            ]))
                          }), 128 /* KEYED_FRAGMENT */)),
                          _createVNode(_component_q_btn, {
                            outline: "",
                            color: "primary",
                            icon: "add",
                            label: "Add length bracket",
                            size: "sm",
                            onClick: _ctx.addCharCountCost
                          }, null, 8 /* PROPS */, ["onClick"])
                        ], 64 /* STABLE_FRAGMENT */))
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _createCommentVNode(" Card B: Popularity "),
              _createElementVNode("div", _hoisted_37, [
                _createVNode(_component_q_card, {
                  id: "strategy-rank",
                  flat: "",
                  bordered: "",
                  class: "full-height q-pa-md"
                }, {
                  default: _withCtx(() => [
                    _createElementVNode("div", _hoisted_38, [
                      _createVNode(_component_q_icon, {
                        name: "trending_up",
                        size: "sm",
                        class: "q-mr-sm text-primary"
                      }),
                      _cache[25] || (_cache[25] = _createElementVNode("div", { class: "col" }, [
                        _createElementVNode("div", { class: "text-subtitle2" }, "Popularity pricing")
                      ], -1 /* CACHED */)),
                      _createVNode(_component_q_chip, {
                        dense: "",
                        outline: !_ctx.hasRankRules,
                        color: _ctx.hasRankRules ? 'primary' : undefined,
                        "text-color": _ctx.hasRankRules ? 'white' : undefined
                      }, {
                        default: _withCtx(() => [
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.hasRankRules ? 'Active' : 'Inactive')
                          }, null, 8 /* PROPS */, _hoisted_39)
                        ]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["outline", "color", "text-color"])
                    ]),
                    _createElementVNode("div", _hoisted_40, [
                      _cache[27] || (_cache[27] = _createTextVNode(" Charge more for names that appear in the Cloudflare top-domains list. Refresh the ranking data from the admin settings. ", -1 /* CACHED */)),
                      _createVNode(_component_q_icon, {
                        name: "info",
                        size: "xs",
                        class: "q-ml-xs"
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_tooltip, null, {
                            default: _withCtx(() => [...(_cache[26] || (_cache[26] = [
                              _createTextVNode(" Requires a Cloudflare API token configured in the extension settings. ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    (!_ctx.hasRankRules)
                      ? (_openBlock(), _createElementBlock("div", _hoisted_41, [
                          _createVNode(_component_q_icon, {
                            name: "trending_up",
                            size: "32px",
                            color: "grey-5"
                          }),
                          _cache[28] || (_cache[28] = _createElementVNode("div", { class: "text-subtitle2 q-mt-sm" }, "No popularity tiers yet", -1 /* CACHED */)),
                          _cache[29] || (_cache[29] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Add tiers to charge premium rates for popular names. ", -1 /* CACHED */)),
                          _createVNode(_component_q_btn, {
                            outline: "",
                            color: "primary",
                            icon: "add",
                            label: "Add rank tier",
                            size: "sm",
                            onClick: _ctx.addRankCost
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]))
                      : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.domainForm.data.cost_extra.rank_cost, (item, index) => {
                            return (_openBlock(), _createElementBlock("div", {
                              key: 'rc' + index,
                              class: "row q-col-gutter-sm q-mb-sm items-end"
                            }, [
                              _createElementVNode("div", _hoisted_42, [
                                _createVNode(_component_q_select, {
                                  filled: "",
                                  dense: "",
                                  "emit-value": "",
                                  "map-options": "",
                                  modelValue: item.bracket,
                                  "onUpdate:modelValue": [$event => ((item.bracket) = $event), _ctx.sortRankCosts],
                                  options: _ctx.rankBracketOptions,
                                  label: "Up to rank"
                                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
                              ]),
                              _createElementVNode("div", _hoisted_43, [
                                _createVNode(_component_q_input, {
                                  filled: "",
                                  dense: "",
                                  modelValue: item.amount,
                                  "onUpdate:modelValue": $event => ((item.amount) = $event),
                                  modelModifiers: { number: true },
                                  type: "number",
                                  min: "0",
                                  step: "any",
                                  label: "Price / year"
                                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                              ]),
                              _createElementVNode("div", _hoisted_44, [
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  icon: "delete",
                                  color: "grey-7",
                                  onClick: $event => (_ctx.removeRankCost(index))
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[30] || (_cache[30] = [
                                        _createTextVNode("Remove tier", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["onClick"])
                              ])
                            ]))
                          }), 128 /* KEYED_FRAGMENT */)),
                          _createVNode(_component_q_btn, {
                            outline: "",
                            color: "primary",
                            icon: "add",
                            label: "Add rank tier",
                            size: "sm",
                            onClick: _ctx.addRankCost
                          }, null, 8 /* PROPS */, ["onClick"])
                        ], 64 /* STABLE_FRAGMENT */))
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _createCommentVNode(" Card C: Promotions "),
              _createElementVNode("div", _hoisted_45, [
                _createVNode(_component_q_card, {
                  id: "strategy-promo",
                  flat: "",
                  bordered: "",
                  class: "q-pa-md"
                }, {
                  default: _withCtx(() => [
                    _createElementVNode("div", _hoisted_46, [
                      _createVNode(_component_q_icon, {
                        name: "local_offer",
                        size: "sm",
                        class: "q-mr-sm text-primary"
                      }),
                      _cache[31] || (_cache[31] = _createElementVNode("div", { class: "col" }, [
                        _createElementVNode("div", { class: "text-subtitle2" }, "Promo codes")
                      ], -1 /* CACHED */)),
                      _createVNode(_component_q_chip, {
                        dense: "",
                        outline: !_ctx.hasPromotions,
                        color: _ctx.hasPromotions ? 'primary' : undefined,
                        "text-color": _ctx.hasPromotions ? 'white' : undefined
                      }, {
                        default: _withCtx(() => [
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.hasPromotions ? 'Active' : 'Inactive')
                          }, null, 8 /* PROPS */, _hoisted_47)
                        ]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["outline", "color", "text-color"])
                    ]),
                    _cache[37] || (_cache[37] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Offer discounts or reward referrers. Buyers apply a code at checkout. Discount and bonus together cannot exceed 100%. ", -1 /* CACHED */)),
                    (!_ctx.hasPromotions)
                      ? (_openBlock(), _createElementBlock("div", _hoisted_48, [
                          _createVNode(_component_q_icon, {
                            name: "local_offer",
                            size: "32px",
                            color: "grey-5"
                          }),
                          _cache[32] || (_cache[32] = _createElementVNode("div", { class: "text-subtitle2 q-mt-sm" }, "No promo codes yet", -1 /* CACHED */)),
                          _cache[33] || (_cache[33] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Create a code to offer a discount or reward a referrer. ", -1 /* CACHED */)),
                          _createVNode(_component_q_btn, {
                            outline: "",
                            color: "primary",
                            icon: "add",
                            label: "Add promo code",
                            size: "sm",
                            onClick: _ctx.addPromotion
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]))
                      : (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.domainForm.data.cost_extra.promotions, (item, index) => {
                            return (_openBlock(), _createElementBlock("div", {
                              key: 'promo' + index,
                              class: "nip5-promo-item q-mb-sm"
                            }, [
                              _createElementVNode("div", _hoisted_49, [
                                _createVNode(_component_q_icon, {
                                  name: "local_offer",
                                  size: "xs",
                                  class: "q-mr-sm text-primary"
                                }),
                                _createElementVNode("div", _hoisted_50, [
                                  _cache[34] || (_cache[34] = _createTextVNode(" Promo ", -1 /* CACHED */)),
                                  (item.code)
                                    ? (_openBlock(), _createElementBlock("span", {
                                        key: 0,
                                        class: "text-weight-medium text-monospace",
                                        textContent: _toDisplayString('· ' + item.code)
                                      }, null, 8 /* PROPS */, _hoisted_51))
                                    : _createCommentVNode("v-if", true)
                                ]),
                                (_ctx.promoExceedsLimit(item))
                                  ? (_openBlock(), _createBlock(_component_q_chip, {
                                      key: 0,
                                      dense: "",
                                      color: "negative",
                                      "text-color": "white",
                                      icon: "warning",
                                      class: "q-mr-xs"
                                    }, {
                                      default: _withCtx(() => [...(_cache[35] || (_cache[35] = [
                                        _createTextVNode(" Over 100% ", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    }))
                                  : _createCommentVNode("v-if", true),
                                _createVNode(_component_q_btn, {
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  icon: "delete",
                                  color: "grey-7",
                                  onClick: $event => (_ctx.removePromotion(index))
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_tooltip, null, {
                                      default: _withCtx(() => [...(_cache[36] || (_cache[36] = [
                                        _createTextVNode("Remove promo code", -1 /* CACHED */)
                                      ]))]),
                                      _: 1 /* STABLE */
                                    })
                                  ]),
                                  _: 1 /* STABLE */
                                }, 8 /* PROPS */, ["onClick"])
                              ]),
                              _createElementVNode("div", _hoisted_52, [
                                _createElementVNode("div", _hoisted_53, [
                                  _createVNode(_component_q_input, {
                                    filled: "",
                                    dense: "",
                                    modelValue: item.code,
                                    "onUpdate:modelValue": $event => ((item.code) = $event),
                                    modelModifiers: { trim: true },
                                    label: "Code",
                                    hint: "What buyers type at checkout"
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _createElementVNode("div", _hoisted_54, [
                                  _createVNode(_component_q_input, {
                                    filled: "",
                                    dense: "",
                                    modelValue: item.buyer_discount_percent,
                                    "onUpdate:modelValue": $event => ((item.buyer_discount_percent) = $event),
                                    modelModifiers: { number: true },
                                    type: "number",
                                    min: "0",
                                    max: "100",
                                    step: "any",
                                    label: "Buyer discount %",
                                    suffix: "%"
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _createElementVNode("div", _hoisted_55, [
                                  _createVNode(_component_q_input, {
                                    filled: "",
                                    dense: "",
                                    modelValue: item.referer_bonus_percent,
                                    "onUpdate:modelValue": $event => ((item.referer_bonus_percent) = $event),
                                    modelModifiers: { number: true },
                                    type: "number",
                                    min: "0",
                                    max: "100",
                                    step: "any",
                                    label: "Referrer bonus %",
                                    suffix: "%"
                                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                                ])
                              ]),
                              _createVNode(_component_q_input, {
                                filled: "",
                                dense: "",
                                modelValue: item.selected_referer,
                                "onUpdate:modelValue": $event => ((item.selected_referer) = $event),
                                modelModifiers: { trim: true },
                                label: "Only when referred by (optional)",
                                hint: "Lock this promo to a single referrer identifier"
                              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                            ]))
                          }), 128 /* KEYED_FRAGMENT */)),
                          _createVNode(_component_q_btn, {
                            outline: "",
                            color: "primary",
                            icon: "add",
                            label: "Add promo code",
                            size: "sm",
                            onClick: _ctx.addPromotion
                          }, null, 8 /* PROPS */, ["onClick"])
                        ], 64 /* STABLE_FRAGMENT */))
                  ]),
                  _: 1 /* STABLE */
                })
              ])
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _createCommentVNode(" Sidebar: live preview "),
      _createElementVNode("div", _hoisted_56, [
        _createVNode(_component_q_card, { class: "q-pa-md nip5-sticky-sidebar" }, {
          default: _withCtx(() => [
            _cache[44] || (_cache[44] = _createElementVNode("div", { class: "text-subtitle1 q-mb-xs" }, "Live price preview", -1 /* CACHED */)),
            _cache[45] || (_cache[45] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Type any name to see what a buyer would pay. Updates as you edit pricing. ", -1 /* CACHED */)),
            _createVNode(_component_q_input, {
              filled: "",
              dense: "",
              modelValue: _ctx.previewName,
              "onUpdate:modelValue": $event => ((_ctx.previewName) = $event),
              modelModifiers: { trim: true },
              label: "Test identifier",
              placeholder: "yourname"
            }, {
              append: _withCtx(() => [
                _createElementVNode("span", _hoisted_57, [
                  _cache[39] || (_cache[39] = _createTextVNode("@", -1 /* CACHED */)),
                  _createElementVNode("span", {
                    textContent: _toDisplayString(_ctx.domainForm.data.domain)
                  }, null, 8 /* PROPS */, _hoisted_58)
                ])
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
            _createVNode(_component_q_input, {
              filled: "",
              dense: "",
              class: "q-mt-sm",
              modelValue: _ctx.previewRank,
              "onUpdate:modelValue": $event => ((_ctx.previewRank) = $event),
              modelModifiers: { number: true },
              type: "number",
              min: "0",
              step: "1",
              label: "Simulated rank (optional)",
              hint: "Leave 0 to assume the name is unranked."
            }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
            _createVNode(_component_q_list, {
              bordered: "",
              class: "q-mt-md"
            }, {
              default: _withCtx(() => [
                _createVNode(_component_q_item, null, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_item_section, null, {
                      default: _withCtx(() => [...(_cache[40] || (_cache[40] = [
                        _createTextVNode("Base price", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    }),
                    _createVNode(_component_q_item_section, { side: "" }, {
                      default: _withCtx(() => [
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.formatPrice(_ctx.domainForm.data.cost))
                        }, null, 8 /* PROPS */, _hoisted_59)
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                }),
                _createVNode(_component_q_separator),
                (_ctx.preview.lengthBonus > 0)
                  ? (_openBlock(), _createBlock(_component_q_item, { key: 0 }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_item_section, null, {
                          default: _withCtx(() => [
                            _cache[41] || (_cache[41] = _createTextVNode(" Length bonus ", -1 /* CACHED */)),
                            _createVNode(_component_q_item_label, {
                              caption: "",
                              textContent: _toDisplayString(_ctx.preview.lengthReason)
                            }, null, 8 /* PROPS */, ["textContent"])
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_item_section, { side: "" }, {
                          default: _withCtx(() => [
                            _createElementVNode("span", {
                              textContent: _toDisplayString('+ ' + _ctx.formatPrice(_ctx.preview.lengthBonus))
                            }, null, 8 /* PROPS */, _hoisted_60)
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                (_ctx.preview.rankBonus > 0)
                  ? (_openBlock(), _createBlock(_component_q_item, { key: 1 }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_item_section, null, {
                          default: _withCtx(() => [
                            _cache[42] || (_cache[42] = _createTextVNode(" Popularity bonus ", -1 /* CACHED */)),
                            _createVNode(_component_q_item_label, {
                              caption: "",
                              textContent: _toDisplayString(_ctx.preview.rankReason)
                            }, null, 8 /* PROPS */, ["textContent"])
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_item_section, { side: "" }, {
                          default: _withCtx(() => [
                            _createElementVNode("span", {
                              textContent: _toDisplayString('+ ' + _ctx.formatPrice(_ctx.preview.rankBonus))
                            }, null, 8 /* PROPS */, _hoisted_61)
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true),
                _createVNode(_component_q_separator),
                _createVNode(_component_q_item, { class: "nip5-surface-soft" }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_item_section, { class: "text-weight-bold" }, {
                      default: _withCtx(() => [...(_cache[43] || (_cache[43] = [
                        _createTextVNode("Total / year", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    }),
                    _createVNode(_component_q_item_section, {
                      side: "",
                      class: "text-weight-bold"
                    }, {
                      default: _withCtx(() => [
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.formatPrice(_ctx.preview.pricePerYear))
                        }, null, 8 /* PROPS */, _hoisted_62)
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        })
      ])
    ]),
    _createCommentVNode(" Sticky save bar — pinned at the bottom of the content area so it is\n     always discoverable while editing. "),
    _createElementVNode("div", _hoisted_63, [
      _createElementVNode("div", _hoisted_64, [
        _createElementVNode("div", _hoisted_65, [
          _createElementVNode("div", _hoisted_66, [
            _createVNode(_component_q_icon, {
              name: "info",
              size: "xs",
              class: "q-mr-xs"
            }),
            _cache[46] || (_cache[46] = _createTextVNode(" Changes are only applied when you press Save. ", -1 /* CACHED */))
          ]),
          _createElementVNode("div", _hoisted_67, [
            _createVNode(_component_q_btn, {
              unelevated: "",
              color: "primary",
              icon: "save",
              label: "Save changes",
              onClick: _ctx.saveDomain,
              disable: _ctx.domainForm.data.wallet == null || _ctx.domainForm.data.currency == null
            }, null, 8 /* PROPS */, ["onClick", "disable"])
          ])
        ])
      ])
    ])
  ], 64 /* STABLE_FRAGMENT */))
}
})()
const signupView = (()=>{
const { createCommentVNode: _createCommentVNode, createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, resolveComponent: _resolveComponent, createVNode: _createVNode, withModifiers: _withModifiers, withKeys: _withKeys, withCtx: _withCtx, openBlock: _openBlock, createElementBlock: _createElementBlock, createBlock: _createBlock, Fragment: _Fragment } = Vue

const _hoisted_1 = { class: "row justify-center q-pa-md" }
const _hoisted_2 = { class: "col-12 col-md-8 col-lg-6" }
const _hoisted_3 = { key: 0 }
const _hoisted_4 = { class: "nip5-landing-hero" }
const _hoisted_5 = { class: "row items-center q-gutter-x-sm q-mb-md" }
const _hoisted_6 = ["textContent"]
const _hoisted_7 = { class: "nip5-landing-sub q-mt-sm" }
const _hoisted_8 = ["textContent"]
const _hoisted_9 = { class: "row items-center q-mb-sm" }
const _hoisted_10 = { class: "text-subtitle2 col" }
const _hoisted_11 = { class: "text-caption text-grey-7 col-auto" }
const _hoisted_12 = ["textContent"]
const _hoisted_13 = { class: "text-grey-8 text-body1" }
const _hoisted_14 = ["textContent"]
const _hoisted_15 = {
  class: "q-mt-sm",
  style: {"min-height":"24px"}
}
const _hoisted_16 = {
  key: 0,
  class: "text-caption text-grey-7"
}
const _hoisted_17 = {
  key: 1,
  class: "text-caption text-positive"
}
const _hoisted_18 = ["textContent"]
const _hoisted_19 = {
  key: 0,
  class: "text-grey-7"
}
const _hoisted_20 = ["textContent"]
const _hoisted_21 = ["textContent"]
const _hoisted_22 = {
  key: 2,
  class: "text-caption text-negative"
}
const _hoisted_23 = ["textContent"]
const _hoisted_24 = {
  key: 3,
  class: "text-caption text-warning"
}
const _hoisted_25 = ["textContent"]
const _hoisted_26 = { class: "row q-col-gutter-sm q-mt-md" }
const _hoisted_27 = { class: "col-12 col-sm-4" }
const _hoisted_28 = { class: "nip5-trust-pill" }
const _hoisted_29 = { class: "col-12 col-sm-4" }
const _hoisted_30 = { class: "nip5-trust-pill" }
const _hoisted_31 = { class: "col-12 col-sm-4" }
const _hoisted_32 = { class: "nip5-trust-pill" }
const _hoisted_33 = { class: "nip5-section q-mt-xl" }
const _hoisted_34 = { class: "row items-center no-wrap q-gutter-x-md nip5-section-head" }
const _hoisted_35 = { class: "row q-col-gutter-md q-mt-sm" }
const _hoisted_36 = { class: "col-12 col-md-4" }
const _hoisted_37 = { class: "row items-center no-wrap q-gutter-x-md q-mb-sm" }
const _hoisted_38 = { class: "text-caption text-grey-7" }
const _hoisted_39 = ["textContent"]
const _hoisted_40 = { class: "col-12 col-md-4" }
const _hoisted_41 = { class: "row items-center no-wrap q-gutter-x-md q-mb-sm" }
const _hoisted_42 = { class: "col-12 col-md-4" }
const _hoisted_43 = { class: "row items-center no-wrap q-gutter-x-md q-mb-sm" }
const _hoisted_44 = { class: "row items-center no-wrap q-gutter-x-md nip5-section-head" }
const _hoisted_45 = { class: "row q-col-gutter-sm q-mb-lg nip5-action-row" }
const _hoisted_46 = { class: "col-12 col-sm-auto" }
const _hoisted_47 = { class: "col-12 col-sm-auto" }
const _hoisted_48 = { class: "col-12 col-sm-auto" }
const _hoisted_49 = ["textContent"]
const _hoisted_50 = { class: "row items-center no-wrap q-gutter-x-md nip5-section-head" }
const _hoisted_51 = { class: "text-caption text-grey-7 q-mb-md" }
const _hoisted_52 = {
  class: "q-mt-sm",
  style: {"min-height":"20px"}
}
const _hoisted_53 = ["textContent"]
const _hoisted_54 = { class: "q-mt-lg" }
const _hoisted_55 = { class: "text-subtitle2 q-mb-sm" }
const _hoisted_56 = { class: "row q-col-gutter-sm q-mt-sm" }
const _hoisted_57 = { class: "col-12 col-sm" }
const _hoisted_58 = { class: "col-12 col-sm" }
const _hoisted_59 = { class: "row items-center no-wrap" }
const _hoisted_60 = { class: "col" }
const _hoisted_61 = ["textContent"]
const _hoisted_62 = { class: "text-caption text-grey-7" }
const _hoisted_63 = ["textContent"]
const _hoisted_64 = ["textContent"]
const _hoisted_65 = { class: "row q-col-gutter-sm q-mt-lg items-center" }
const _hoisted_66 = { class: "col-12 col-sm-auto" }
const _hoisted_67 = { class: "col-12 col-sm-auto" }
const _hoisted_68 = { class: "row items-center no-wrap q-gutter-x-md nip5-section-head text-left" }
const _hoisted_69 = { class: "text-h6" }
const _hoisted_70 = ["textContent"]
const _hoisted_71 = { class: "row q-col-gutter-sm q-mt-md q-mb-md justify-center nip5-action-row" }
const _hoisted_72 = { class: "col-12 col-sm-auto" }
const _hoisted_73 = { class: "col-12 col-sm-auto" }
const _hoisted_74 = { class: "text-caption text-grey-7" }
const _hoisted_75 = {
  key: 4,
  class: "q-mt-xl"
}
const _hoisted_76 = { class: "row items-center no-wrap q-gutter-x-md nip5-section-head" }
const _hoisted_77 = ["textContent"]

return function render(_ctx, _cache) {
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_spinner_dots = _resolveComponent("q-spinner-dots")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_banner = _resolveComponent("q-banner")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_avatar = _resolveComponent("q-avatar")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_chip = _resolveComponent("q-chip")
  const _component_q_btn_toggle = _resolveComponent("q-btn-toggle")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_responsive = _resolveComponent("q-responsive")
  const _component_q_card_section = _resolveComponent("q-card-section")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createCommentVNode(" Landing — hero + marketing sections; hidden once the user has paid "),
      (!_ctx.success)
        ? (_openBlock(), _createElementBlock("div", _hoisted_3, [
            _createCommentVNode(" Hero "),
            _createElementVNode("section", _hoisted_4, [
              _createElementVNode("div", _hoisted_5, [
                _cache[0] || (_cache[0] = _createElementVNode("img", {
                  src: "/ext-assets/nostrnames/image/nostr.png",
                  alt: "Nostr",
                  class: "nip5-brand-mark"
                }, null, -1 /* CACHED */)),
                _createElementVNode("div", {
                  class: "text-overline text-grey-7 nip5-eyebrow",
                  textContent: _toDisplayString(_ctx.domain)
                }, null, 8 /* PROPS */, _hoisted_6)
              ]),
              _cache[14] || (_cache[14] = _createElementVNode("h1", { class: "nip5-landing-headline" }, [
                _createTextVNode(" Your name on Nostr. "),
                _createElementVNode("span", { class: "text-primary" }, "Forever yours.")
              ], -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_7, [
                _cache[1] || (_cache[1] = _createTextVNode(" A verified handle like ", -1 /* CACHED */)),
                _createElementVNode("span", {
                  class: "text-monospace text-primary",
                  textContent: _toDisplayString(_ctx.previewHandle)
                }, null, 8 /* PROPS */, _hoisted_8),
                _cache[2] || (_cache[2] = _createTextVNode(" that you pay once with Lightning. Yours to keep as long as you renew. ", -1 /* CACHED */))
              ]),
              _createCommentVNode(" Primary search — the single most important UI on the page "),
              _createVNode(_component_q_card, {
                flat: "",
                bordered: "",
                class: "nip5-hero-search q-mt-lg q-pa-md"
              }, {
                default: _withCtx(() => [
                  _createElementVNode("div", _hoisted_9, [
                    _createElementVNode("div", _hoisted_10, [
                      _createVNode(_component_q_icon, {
                        name: "search",
                        size: "xs",
                        class: "q-mr-xs text-primary"
                      }),
                      _cache[3] || (_cache[3] = _createTextVNode(" See if your name is free ", -1 /* CACHED */))
                    ]),
                    _createElementVNode("div", _hoisted_11, [
                      _cache[4] || (_cache[4] = _createTextVNode(" From ", -1 /* CACHED */)),
                      _createElementVNode("span", {
                        class: "text-weight-medium",
                        textContent: _toDisplayString(_ctx.baseCostFormatted)
                      }, null, 8 /* PROPS */, _hoisted_12),
                      _cache[5] || (_cache[5] = _createTextVNode(" / year ", -1 /* CACHED */))
                    ])
                  ]),
                  _createVNode(_component_q_input, {
                    filled: "",
                    modelValue: _ctx.form.local_part,
                    "onUpdate:modelValue": $event => ((_ctx.form.local_part) = $event),
                    modelModifiers: { trim: true },
                    label: "Your name",
                    placeholder: "yourname",
                    error: _ctx.availability.state === 'taken' || _ctx.availability.state === 'invalid',
                    "error-message": _ctx.availability.message,
                    "hide-bottom-space": "",
                    onKeydown: _withKeys(_withModifiers(_ctx.claimName, ["prevent"]), ["enter"])
                  }, {
                    append: _withCtx(() => [
                      _createElementVNode("span", _hoisted_13, [
                        _cache[6] || (_cache[6] = _createTextVNode("@", -1 /* CACHED */)),
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.domain)
                        }, null, 8 /* PROPS */, _hoisted_14)
                      ])
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "error", "error-message", "onKeydown"]),
                  _createElementVNode("div", _hoisted_15, [
                    (_ctx.availability.state === 'checking')
                      ? (_openBlock(), _createElementBlock("div", _hoisted_16, [
                          _createVNode(_component_q_spinner_dots, {
                            size: "sm",
                            class: "q-mr-xs"
                          }),
                          _cache[7] || (_cache[7] = _createTextVNode(" Checking availability… ", -1 /* CACHED */))
                        ]))
                      : (_ctx.availability.state === 'available')
                        ? (_openBlock(), _createElementBlock("div", _hoisted_17, [
                            _createVNode(_component_q_icon, {
                              name: "check_circle",
                              size: "xs",
                              class: "q-mr-xs"
                            }),
                            _createElementVNode("span", {
                              textContent: _toDisplayString(_ctx.previewHandle)
                            }, null, 8 /* PROPS */, _hoisted_18),
                            _cache[10] || (_cache[10] = _createTextVNode(" is available ", -1 /* CACHED */)),
                            (_ctx.availability.priceFormatted)
                              ? (_openBlock(), _createElementBlock("span", _hoisted_19, [
                                  _cache[8] || (_cache[8] = _createTextVNode(" · ", -1 /* CACHED */)),
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.availability.priceFormatted)
                                  }, null, 8 /* PROPS */, _hoisted_20),
                                  _cache[9] || (_cache[9] = _createTextVNode(" / year ", -1 /* CACHED */)),
                                  (_ctx.availability.priceReason)
                                    ? (_openBlock(), _createBlock(_component_q_icon, {
                                        key: 0,
                                        name: "info",
                                        size: "xs",
                                        class: "q-ml-xs cursor-pointer"
                                      }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_tooltip, { "max-width": "240px" }, {
                                            default: _withCtx(() => [
                                              _createElementVNode("span", {
                                                textContent: _toDisplayString(_ctx.availability.priceReason)
                                              }, null, 8 /* PROPS */, _hoisted_21)
                                            ]),
                                            _: 1 /* STABLE */
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      }))
                                    : _createCommentVNode("v-if", true)
                                ]))
                              : _createCommentVNode("v-if", true)
                          ]))
                        : (_ctx.availability.state === 'taken')
                          ? (_openBlock(), _createElementBlock("div", _hoisted_22, [
                              _createVNode(_component_q_icon, {
                                name: "cancel",
                                size: "xs",
                                class: "q-mr-xs"
                              }),
                              _createElementVNode("span", {
                                textContent: _toDisplayString(_ctx.availability.message)
                              }, null, 8 /* PROPS */, _hoisted_23)
                            ]))
                          : (_ctx.availability.state === 'invalid')
                            ? (_openBlock(), _createElementBlock("div", _hoisted_24, [
                                _createVNode(_component_q_icon, {
                                  name: "warning",
                                  size: "xs",
                                  class: "q-mr-xs"
                                }),
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(_ctx.availability.message)
                                }, null, 8 /* PROPS */, _hoisted_25)
                              ]))
                            : _createCommentVNode("v-if", true)
                  ]),
                  (_ctx.availability.state === 'available')
                    ? (_openBlock(), _createBlock(_component_q_btn, {
                        key: 0,
                        unelevated: "",
                        color: "primary",
                        "icon-right": "arrow_forward",
                        label: `Claim ${_ctx.previewHandle}`,
                        class: "full-width q-mt-md",
                        onClick: _ctx.claimName
                      }, null, 8 /* PROPS */, ["label", "onClick"]))
                    : _createCommentVNode("v-if", true)
                ]),
                _: 1 /* STABLE */
              }),
              _createCommentVNode(" Trust pills — three quick reassurances "),
              _createElementVNode("div", _hoisted_26, [
                _createElementVNode("div", _hoisted_27, [
                  _createElementVNode("div", _hoisted_28, [
                    _createVNode(_component_q_icon, {
                      name: "flash_on",
                      size: "sm",
                      color: "primary"
                    }),
                    _cache[11] || (_cache[11] = _createElementVNode("span", null, "Sixty-second checkout", -1 /* CACHED */))
                  ])
                ]),
                _createElementVNode("div", _hoisted_29, [
                  _createElementVNode("div", _hoisted_30, [
                    _createVNode(_component_q_icon, {
                      name: "language",
                      size: "sm",
                      color: "primary"
                    }),
                    _cache[12] || (_cache[12] = _createElementVNode("span", null, "Works in every Nostr client", -1 /* CACHED */))
                  ])
                ]),
                _createElementVNode("div", _hoisted_31, [
                  _createElementVNode("div", _hoisted_32, [
                    _createVNode(_component_q_icon, {
                      name: "vpn_key",
                      size: "sm",
                      color: "primary"
                    }),
                    _cache[13] || (_cache[13] = _createElementVNode("span", null, "You can't be locked out", -1 /* CACHED */))
                  ])
                ])
              ])
            ]),
            _createCommentVNode(" What you get "),
            _createElementVNode("section", _hoisted_33, [
              _createElementVNode("div", _hoisted_34, [
                _createVNode(_component_q_icon, {
                  name: "stars",
                  size: "28px",
                  color: "primary"
                }),
                _cache[15] || (_cache[15] = _createElementVNode("div", null, [
                  _createElementVNode("div", { class: "text-overline text-grey-7 nip5-eyebrow" }, " What you get "),
                  _createElementVNode("div", { class: "text-h6" }, " A real digital identity, not just a username ")
                ], -1 /* CACHED */))
              ]),
              _createElementVNode("div", _hoisted_35, [
                _createElementVNode("div", _hoisted_36, [
                  _createVNode(_component_q_card, {
                    flat: "",
                    bordered: "",
                    class: "nip5-feature-card full-height"
                  }, {
                    default: _withCtx(() => [
                      _createElementVNode("div", _hoisted_37, [
                        _createVNode(_component_q_icon, {
                          name: "verified",
                          size: "28px",
                          color: "primary"
                        }),
                        _cache[16] || (_cache[16] = _createElementVNode("div", { class: "text-subtitle2 col" }, "Verified everywhere", -1 /* CACHED */))
                      ]),
                      _createElementVNode("div", _hoisted_38, [
                        _cache[17] || (_cache[17] = _createTextVNode(" A small NIP-05 badge that confirms ", -1 /* CACHED */)),
                        _createElementVNode("span", {
                          class: "text-monospace",
                          textContent: _toDisplayString(_ctx.previewHandle)
                        }, null, 8 /* PROPS */, _hoisted_39),
                        _cache[18] || (_cache[18] = _createTextVNode(" is really you in any Nostr client. ", -1 /* CACHED */))
                      ])
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _createElementVNode("div", _hoisted_40, [
                  _createVNode(_component_q_card, {
                    flat: "",
                    bordered: "",
                    class: "nip5-feature-card full-height"
                  }, {
                    default: _withCtx(() => [
                      _createElementVNode("div", _hoisted_41, [
                        _createVNode(_component_q_icon, {
                          name: "vpn_key",
                          size: "28px",
                          color: "primary"
                        }),
                        _cache[19] || (_cache[19] = _createElementVNode("div", { class: "text-subtitle2 col" }, "A name that's truly yours", -1 /* CACHED */))
                      ]),
                      _cache[20] || (_cache[20] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " You own the Nostr key. Nobody can take the handle away from you while you renew it. ", -1 /* CACHED */))
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _createElementVNode("div", _hoisted_42, [
                  _createVNode(_component_q_card, {
                    flat: "",
                    bordered: "",
                    class: "nip5-feature-card full-height"
                  }, {
                    default: _withCtx(() => [
                      _createElementVNode("div", _hoisted_43, [
                        _createVNode(_component_q_icon, {
                          name: "autorenew",
                          size: "28px",
                          color: "primary"
                        }),
                        _cache[21] || (_cache[21] = _createElementVNode("div", { class: "text-subtitle2 col" }, "A safety net for keys", -1 /* CACHED */))
                      ]),
                      _cache[22] || (_cache[22] = _createElementVNode("div", { class: "text-caption text-grey-7" }, " Lose your keys? Use your recovery link to assign a new key to the same handle. No drama. ", -1 /* CACHED */))
                    ]),
                    _: 1 /* STABLE */
                  })
                ])
              ])
            ])
          ]))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Success state "),
      (_ctx.success)
        ? (_openBlock(), _createBlock(_component_q_card, {
            key: 1,
            class: "q-pa-lg q-mt-md"
          }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_44, [
                _createVNode(_component_q_icon, {
                  name: "check_circle",
                  size: "32px",
                  color: "positive"
                }),
                _cache[23] || (_cache[23] = _createElementVNode("div", null, [
                  _createElementVNode("div", { class: "text-overline text-grey-7 nip5-eyebrow" }, "Live"),
                  _createElementVNode("div", { class: "text-h6" }, "Your identity is live")
                ], -1 /* CACHED */))
              ]),
              _cache[37] || (_cache[37] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md" }, " Use the handle below in any Nostr client that supports NIP-05. ", -1 /* CACHED */)),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                readonly: "",
                "model-value": _ctx.successHandle,
                class: "q-mb-md text-monospace"
              }, {
                append: _withCtx(() => [
                  _createVNode(_component_q_btn, {
                    flat: "",
                    dense: "",
                    round: "",
                    icon: "content_copy",
                    onClick: $event => (_ctx.copyText(_ctx.successHandle, 'Handle copied'))
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[24] || (_cache[24] = [
                          _createTextVNode("Copy handle", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["model-value"]),
              (_ctx.successData.rotation_secret)
                ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
                    _createVNode(_component_q_banner, {
                      rounded: "",
                      class: "nip5-banner-warning q-mb-md",
                      dense: ""
                    }, {
                      avatar: _withCtx(() => [
                        _createVNode(_component_q_icon, { name: "bookmark" })
                      ]),
                      default: _withCtx(() => [
                        _cache[25] || (_cache[25] = _createElementVNode("div", { class: "text-subtitle2 q-mb-xs" }, "Save the link and secret now", -1 /* CACHED */)),
                        _cache[26] || (_cache[26] = _createElementVNode("div", { class: "text-caption" }, " You'll need it if you ever lose your Nostr keys. Save both fields, or download the recovery file with the button below. ", -1 /* CACHED */))
                      ]),
                      _: 1 /* STABLE */
                    }),
                    _createVNode(_component_q_input, {
                      filled: "",
                      dense: "",
                      readonly: "",
                      label: "Recovery link",
                      "model-value": _ctx.recoveryLink,
                      class: "q-mb-md text-monospace"
                    }, {
                      append: _withCtx(() => [
                        _createVNode(_component_q_btn, {
                          flat: "",
                          dense: "",
                          round: "",
                          icon: "content_copy",
                          onClick: $event => (_ctx.copyText(_ctx.recoveryLink, 'Recovery link copied'))
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_tooltip, null, {
                              default: _withCtx(() => [...(_cache[27] || (_cache[27] = [
                                _createTextVNode("Copy link", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["onClick"])
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["model-value"]),
                    _createVNode(_component_q_input, {
                      filled: "",
                      dense: "",
                      readonly: "",
                      label: "Recovery secret",
                      "model-value": _ctx.successData.rotation_secret,
                      class: "q-mb-md text-monospace"
                    }, null, 8 /* PROPS */, ["model-value"]),
                    _createElementVNode("div", _hoisted_45, [
                      _createElementVNode("div", _hoisted_46, [
                        _createVNode(_component_q_btn, {
                          outline: "",
                          color: "primary",
                          icon: "content_copy",
                          label: "Copy link",
                          class: "full-width",
                          onClick: $event => (_ctx.copyText(_ctx.recoveryLink, 'Recovery link copied'))
                        }, null, 8 /* PROPS */, ["onClick"])
                      ]),
                      _createElementVNode("div", _hoisted_47, [
                        _createVNode(_component_q_btn, {
                          outline: "",
                          color: "primary",
                          icon: "download",
                          label: "Download as CSV",
                          class: "full-width",
                          onClick: _ctx.downloadRecovery
                        }, null, 8 /* PROPS */, ["onClick"])
                      ]),
                      _createElementVNode("div", _hoisted_48, [
                        _createVNode(_component_q_btn, {
                          outline: "",
                          color: "primary",
                          icon: "open_in_new",
                          label: "Open rotation page",
                          class: "full-width",
                          onClick: $event => (_ctx.open(_ctx.recoveryLink))
                        }, null, 8 /* PROPS */, ["onClick"])
                      ])
                    ]),
                    _createVNode(_component_q_separator, { class: "q-my-md" })
                  ], 64 /* STABLE_FRAGMENT */))
                : _createCommentVNode("v-if", true),
              _cache[38] || (_cache[38] = _createElementVNode("div", { class: "text-subtitle2 q-mb-sm" }, "Next steps", -1 /* CACHED */)),
              _createVNode(_component_q_list, { dense: "" }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_item, null, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_avatar, {
                            size: "24px",
                            color: "primary",
                            "text-color": "white"
                          }, {
                            default: _withCtx(() => [...(_cache[28] || (_cache[28] = [
                              _createTextVNode("1", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [...(_cache[29] || (_cache[29] = [
                          _createTextVNode("Open your Nostr client.", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_item, null, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_avatar, {
                            size: "24px",
                            color: "primary",
                            "text-color": "white"
                          }, {
                            default: _withCtx(() => [...(_cache[30] || (_cache[30] = [
                              _createTextVNode("2", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [...(_cache[31] || (_cache[31] = [
                          _createTextVNode("Go to profile settings.", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_item, null, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_avatar, {
                            size: "24px",
                            color: "primary",
                            "text-color": "white"
                          }, {
                            default: _withCtx(() => [...(_cache[32] || (_cache[32] = [
                              _createTextVNode("3", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [
                          _cache[33] || (_cache[33] = _createTextVNode(" Paste ", -1 /* CACHED */)),
                          _createElementVNode("span", {
                            class: "text-monospace",
                            textContent: _toDisplayString(_ctx.successHandle)
                          }, null, 8 /* PROPS */, _hoisted_49),
                          _cache[34] || (_cache[34] = _createTextVNode(" into the NIP-05 field and save. ", -1 /* CACHED */))
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_item, null, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_section, { avatar: "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_avatar, {
                            size: "24px",
                            color: "primary",
                            "text-color": "white"
                          }, {
                            default: _withCtx(() => [...(_cache[35] || (_cache[35] = [
                              _createTextVNode("4", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_item_section, null, {
                        default: _withCtx(() => [...(_cache[36] || (_cache[36] = [
                          _createTextVNode(" Your verified badge appears within a few minutes. ", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          }))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Order form — single focused card, no stepper. Replaces the\n         previous q-stepper which rendered awkwardly on mobile and\n         over-structured a 2-step flow. The same card swaps to the QR\n         view once an invoice is created. "),
      (!_ctx.success && _ctx.availability.state === 'available' && !_ctx.invoice)
        ? (_openBlock(), _createBlock(_component_q_card, {
            key: 2,
            id: "signup-stepper",
            class: "q-pa-lg q-mt-xl"
          }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_50, [
                _createVNode(_component_q_icon, {
                  name: "vpn_key",
                  size: "28px",
                  color: "primary"
                }),
                _cache[39] || (_cache[39] = _createElementVNode("div", null, [
                  _createElementVNode("div", { class: "text-overline text-grey-7 nip5-eyebrow" }, "Almost done"),
                  _createElementVNode("div", { class: "text-h6" }, "Link your Nostr key")
                ], -1 /* CACHED */))
              ]),
              _createElementVNode("div", _hoisted_51, [
                _cache[41] || (_cache[41] = _createTextVNode(" Your Nostr public key. This is the part that's safe to share. ", -1 /* CACHED */)),
                _createVNode(_component_q_icon, {
                  name: "info",
                  size: "xs",
                  class: "q-ml-xs cursor-pointer"
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_tooltip, { "max-width": "280px" }, {
                      default: _withCtx(() => [...(_cache[40] || (_cache[40] = [
                        _createTextVNode(" It starts with ", -1 /* CACHED */),
                        _createElementVNode("span", { class: "text-monospace" }, "npub1…", -1 /* CACHED */),
                        _createTextVNode(" or is a 64-character hex string. Never paste your private key (", -1 /* CACHED */),
                        _createElementVNode("span", { class: "text-monospace" }, "nsec…", -1 /* CACHED */),
                        _createTextVNode("). That stays in your wallet or signer. ", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _createVNode(_component_q_input, {
                filled: "",
                modelValue: _ctx.form.pubkey,
                "onUpdate:modelValue": $event => ((_ctx.form.pubkey) = $event),
                modelModifiers: { trim: true },
                label: "Your public key",
                placeholder: "npub1…",
                error: _ctx.pubkeyState === 'invalid',
                "error-message": "Enter a valid npub or 64-character hex key",
                "hide-bottom-space": ""
              }, {
                append: _withCtx(() => [
                  _createVNode(_component_q_btn, {
                    flat: "",
                    dense: "",
                    round: "",
                    icon: "content_paste",
                    onClick: _ctx.pasteFromClipboard
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[42] || (_cache[42] = [
                          _createTextVNode("Paste from clipboard", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "error"]),
              _createElementVNode("div", _hoisted_52, [
                (_ctx.pubkeyState === 'npub' || _ctx.pubkeyState === 'hex')
                  ? (_openBlock(), _createBlock(_component_q_chip, {
                      key: 0,
                      dense: "",
                      color: "positive",
                      "text-color": "white",
                      icon: "check"
                    }, {
                      default: _withCtx(() => [
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.pubkeyState === 'npub' ? 'Valid npub' : 'Valid hex key')
                        }, null, 8 /* PROPS */, _hoisted_53)
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true)
              ]),
              _createElementVNode("div", _hoisted_54, [
                _createElementVNode("div", _hoisted_55, [
                  _cache[44] || (_cache[44] = _createTextVNode(" Duration ", -1 /* CACHED */)),
                  _createVNode(_component_q_icon, {
                    name: "info",
                    size: "xs",
                    class: "cursor-pointer"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, { "max-width": "240px" }, {
                        default: _withCtx(() => [...(_cache[43] || (_cache[43] = [
                          _createTextVNode(" You can renew before expiry to keep your handle. ", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _createVNode(_component_q_btn_toggle, {
                  modelValue: _ctx.form.years,
                  "onUpdate:modelValue": $event => ((_ctx.form.years) = $event),
                  options: _ctx.yearOptions,
                  "toggle-color": "primary",
                  unelevated: "",
                  spread: "",
                  "no-caps": ""
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
              ]),
              _createVNode(_component_q_expansion_item, {
                dense: "",
                class: "q-mt-md",
                icon: "local_offer",
                label: "Have a promo code?"
              }, {
                default: _withCtx(() => [
                  _createElementVNode("div", _hoisted_56, [
                    _createElementVNode("div", _hoisted_57, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.form.promo_code,
                        "onUpdate:modelValue": $event => ((_ctx.form.promo_code) = $event),
                        modelModifiers: { trim: true },
                        label: "Promo code"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _createElementVNode("div", _hoisted_58, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.form.referer,
                        "onUpdate:modelValue": $event => ((_ctx.form.referer) = $event),
                        modelModifiers: { trim: true },
                        label: "Referred by (optional)",
                        hint: "Identifier of the person who referred you"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ])
                ]),
                _: 1 /* STABLE */
              }),
              _createCommentVNode(" Live total — always visible, updates as duration / promo change "),
              _createVNode(_component_q_card, {
                flat: "",
                bordered: "",
                class: "q-mt-lg q-pa-md nip5-surface-soft"
              }, {
                default: _withCtx(() => [
                  _createElementVNode("div", _hoisted_59, [
                    _createElementVNode("div", _hoisted_60, [
                      _cache[46] || (_cache[46] = _createElementVNode("div", { class: "text-caption text-grey-7" }, "Total", -1 /* CACHED */)),
                      _createElementVNode("div", {
                        class: "text-h5",
                        textContent: _toDisplayString(_ctx.totalFormatted)
                      }, null, 8 /* PROPS */, _hoisted_61),
                      _createElementVNode("div", _hoisted_62, [
                        _cache[45] || (_cache[45] = _createTextVNode(" for ", -1 /* CACHED */)),
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.form.years)
                        }, null, 8 /* PROPS */, _hoisted_63),
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.form.years == 1 ? 'year' : 'years')
                        }, null, 8 /* PROPS */, _hoisted_64)
                      ])
                    ])
                  ])
                ]),
                _: 1 /* STABLE */
              }),
              _createCommentVNode(" Actions: secondary back-to-name on the left, primary pay on\n           the right. Stack on xs so the primary CTA is always full width\n           where thumbs land. "),
              _createElementVNode("div", _hoisted_65, [
                _createElementVNode("div", _hoisted_66, [
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey-7",
                    icon: "arrow_upward",
                    label: "Change name",
                    class: "full-width",
                    onClick: _ctx.changeName
                  }, null, 8 /* PROPS */, ["onClick"])
                ]),
                _cache[47] || (_cache[47] = _createElementVNode("div", { class: "col" }, null, -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_67, [
                  _createVNode(_component_q_btn, {
                    unelevated: "",
                    color: "primary",
                    "icon-right": "flash_on",
                    label: "Generate Lightning invoice",
                    class: "full-width",
                    loading: _ctx.creatingInvoice,
                    disable: _ctx.pubkeyState !== 'npub' && _ctx.pubkeyState !== 'hex',
                    onClick: _ctx.createAddress
                  }, null, 8 /* PROPS */, ["loading", "disable", "onClick"])
                ])
              ])
            ]),
            _: 1 /* STABLE */
          }))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Pay card — appears once an invoice has been generated. Swaps in\n         place of the form so the user only sees one focused screen at a\n         time. Polling continues in the background; on success the whole\n         block is hidden by the parent v-if and the success card shows. "),
      (!_ctx.success && _ctx.availability.state === 'available' && _ctx.invoice)
        ? (_openBlock(), _createBlock(_component_q_card, {
            key: 3,
            id: "signup-pay",
            class: "q-pa-lg q-mt-xl text-center"
          }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_68, [
                _createVNode(_component_q_icon, {
                  name: "flash_on",
                  size: "28px",
                  color: "primary"
                }),
                _createElementVNode("div", null, [
                  _cache[49] || (_cache[49] = _createElementVNode("div", { class: "text-overline text-grey-7 nip5-eyebrow" }, "Pay", -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_69, [
                    _cache[48] || (_cache[48] = _createTextVNode(" Scan to pay ", -1 /* CACHED */)),
                    _createElementVNode("span", {
                      textContent: _toDisplayString(_ctx.totalFormatted)
                    }, null, 8 /* PROPS */, _hoisted_70)
                  ])
                ])
              ]),
              _cache[51] || (_cache[51] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mb-md text-left" }, " Use any Lightning wallet. Your handle activates the moment payment lands. ", -1 /* CACHED */)),
              _createVNode(_component_q_responsive, {
                ratio: 1,
                class: "q-mx-auto cursor-pointer",
                style: {"max-width":"280px"},
                onClick: _ctx.openInWallet
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_qrcode_vue, {
                    size: 280,
                    margin: 4,
                    level: "M",
                    value: _ctx.invoice.payment_request
                  }, null, 8 /* PROPS */, ["value"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick"]),
              _createElementVNode("div", _hoisted_71, [
                _createElementVNode("div", _hoisted_72, [
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "primary",
                    icon: "content_copy",
                    label: "Copy invoice",
                    class: "full-width",
                    onClick: $event => (_ctx.copyText(_ctx.invoice.payment_request, 'Invoice copied'))
                  }, null, 8 /* PROPS */, ["onClick"])
                ]),
                _createElementVNode("div", _hoisted_73, [
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "primary",
                    icon: "open_in_new",
                    label: "Copy to wallet",
                    class: "full-width",
                    onClick: _ctx.openInWallet
                  }, null, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              _createElementVNode("div", _hoisted_74, [
                _createVNode(_component_q_spinner_dots, {
                  size: "sm",
                  class: "q-mr-xs"
                }),
                _cache[50] || (_cache[50] = _createTextVNode(" Waiting for payment… ", -1 /* CACHED */))
              ])
            ]),
            _: 1 /* STABLE */
          }))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Help / FAQ "),
      (!_ctx.success)
        ? (_openBlock(), _createElementBlock("section", _hoisted_75, [
            _createElementVNode("div", _hoisted_76, [
              _createVNode(_component_q_icon, {
                name: "help_outline",
                size: "28px",
                color: "primary"
              }),
              _cache[52] || (_cache[52] = _createElementVNode("div", null, [
                _createElementVNode("div", { class: "text-overline text-grey-7 nip5-eyebrow" }, " Common questions "),
                _createElementVNode("div", { class: "text-h6" }, "Quick answers")
              ], -1 /* CACHED */))
            ])
          ]))
        : _createCommentVNode("v-if", true),
      (!_ctx.success)
        ? (_openBlock(), _createBlock(_component_q_card, {
            key: 5,
            flat: "",
            bordered: "",
            class: "q-mt-sm"
          }, {
            default: _withCtx(() => [
              _createVNode(_component_q_expansion_item, {
                icon: "help_outline",
                label: "What is a Nostr identity?",
                "header-class": "text-weight-medium"
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card_section, { class: "text-caption text-grey-8" }, {
                    default: _withCtx(() => [
                      _cache[53] || (_cache[53] = _createTextVNode(" A Nostr identity (NIP-05) is a human-readable handle like ", -1 /* CACHED */)),
                      _createElementVNode("span", {
                        class: "text-monospace",
                        textContent: _toDisplayString(_ctx.previewHandle)
                      }, null, 8 /* PROPS */, _hoisted_77),
                      _cache[54] || (_cache[54] = _createTextVNode(" that maps to your public key. It lets other users find and verify you across any Nostr client, instead of sharing a long npub. ", -1 /* CACHED */))
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              }),
              _createVNode(_component_q_separator),
              _createVNode(_component_q_expansion_item, {
                icon: "shield",
                label: "Is this safe? What do I share?",
                "header-class": "text-weight-medium"
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card_section, { class: "text-caption text-grey-8" }, {
                    default: _withCtx(() => [...(_cache[55] || (_cache[55] = [
                      _createTextVNode(" You only share your ", -1 /* CACHED */),
                      _createElementVNode("strong", null, "public key", -1 /* CACHED */),
                      _createTextVNode(" (starts with ", -1 /* CACHED */),
                      _createElementVNode("span", { class: "text-monospace" }, "npub1…", -1 /* CACHED */),
                      _createTextVNode("). Never paste your private key (", -1 /* CACHED */),
                      _createElementVNode("span", { class: "text-monospace" }, "nsec1…", -1 /* CACHED */),
                      _createTextVNode(") on any website. Payment happens over the Lightning Network; no card details or personal data are collected. ", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              }),
              _createVNode(_component_q_separator),
              _createVNode(_component_q_expansion_item, {
                icon: "autorenew",
                label: "What if I lose my Nostr keys?",
                "header-class": "text-weight-medium"
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card_section, { class: "text-caption text-grey-8" }, {
                    default: _withCtx(() => [...(_cache[56] || (_cache[56] = [
                      _createTextVNode(" After purchase you receive a ", -1 /* CACHED */),
                      _createElementVNode("strong", null, "recovery link and secret", -1 /* CACHED */),
                      _createTextVNode(". Save it. If your keys are ever lost or compromised, open that link to assign a new key to the same handle. Without the recovery link, the handle cannot be reassigned. ", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              }),
              _createVNode(_component_q_separator),
              _createVNode(_component_q_expansion_item, {
                icon: "update",
                label: "Can I renew or extend later?",
                "header-class": "text-weight-medium"
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card_section, { class: "text-caption text-grey-8" }, {
                    default: _withCtx(() => [...(_cache[57] || (_cache[57] = [
                      _createTextVNode(" Yes. Return to this page and purchase the same name again before it expires to extend it for additional years. ", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          }))
        : _createCommentVNode("v-if", true)
    ])
  ]))
}
})()
const rotateView = (()=>{
const { createCommentVNode: _createCommentVNode, resolveComponent: _resolveComponent, createVNode: _createVNode, createElementVNode: _createElementVNode, withCtx: _withCtx, openBlock: _openBlock, createBlock: _createBlock, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, createElementBlock: _createElementBlock } = Vue

const _hoisted_1 = { class: "row justify-center q-pa-md" }
const _hoisted_2 = { class: "col-12 col-md-8 col-lg-6" }
const _hoisted_3 = { class: "row items-center no-wrap q-gutter-md" }
const _hoisted_4 = { class: "row items-center no-wrap" }
const _hoisted_5 = ["textContent"]
const _hoisted_6 = {
  class: "q-mt-sm",
  style: {"min-height":"20px"}
}
const _hoisted_7 = ["textContent"]
const _hoisted_8 = { class: "q-mt-md" }
const _hoisted_9 = { class: "text-subtitle2 q-mb-sm" }
const _hoisted_10 = { class: "row items-center no-wrap q-mb-xs" }
const _hoisted_11 = { class: "col text-monospace text-grey-8" }
const _hoisted_12 = ["textContent"]
const _hoisted_13 = { class: "row items-center no-wrap" }
const _hoisted_14 = { class: "col text-monospace text-primary text-weight-medium" }
const _hoisted_15 = ["textContent"]
const _hoisted_16 = { class: "q-mt-lg row items-center" }
const _hoisted_17 = ["textContent"]

return function render(_ctx, _cache) {
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_avatar = _resolveComponent("q-avatar")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_chip = _resolveComponent("q-chip")
  const _component_q_banner = _resolveComponent("q-banner")
  const _component_q_space = _resolveComponent("q-space")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createCommentVNode(" Header "),
      _createVNode(_component_q_card, { class: "q-pa-lg" }, {
        default: _withCtx(() => [
          _createElementVNode("div", _hoisted_3, [
            _createVNode(_component_q_icon, {
              name: "autorenew",
              size: "32px",
              color: "primary"
            }),
            _cache[0] || (_cache[0] = _createElementVNode("div", { class: "col" }, [
              _createElementVNode("div", { class: "text-h6" }, "Rotate your Nostr key"),
              _createElementVNode("div", { class: "text-caption text-grey-7" }, " Assign a new public key to an identity you already own. Your handle stays the same. ")
            ], -1 /* CACHED */))
          ]),
          _createVNode(_component_q_separator, { class: "q-my-md" }),
          _cache[1] || (_cache[1] = _createElementVNode("div", { class: "text-caption text-grey-8" }, " Use this page when you have generated a new Nostr keypair (for example because your previous keys were lost, leaked, or migrated to a new signer) and want to keep the same handle. ", -1 /* CACHED */))
        ]),
        _: 1 /* STABLE */
      }),
      _createCommentVNode(" Success state "),
      (_ctx.done)
        ? (_openBlock(), _createBlock(_component_q_card, {
            key: 0,
            class: "q-pa-lg q-mt-md"
          }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_4, [
                _createVNode(_component_q_icon, {
                  name: "check_circle",
                  size: "40px",
                  color: "positive",
                  class: "q-mr-md"
                }),
                _cache[2] || (_cache[2] = _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("div", { class: "text-h6" }, "Key rotated"),
                  _createElementVNode("div", { class: "text-caption text-grey-7" }, " Your handle is now linked to the new public key. Clients may take a few minutes to pick up the change. ")
                ], -1 /* CACHED */))
              ])
            ]),
            _: 1 /* STABLE */
          }))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Current identity "),
      (!_ctx.done)
        ? (_openBlock(), _createBlock(_component_q_card, {
            key: 1,
            class: "q-pa-md q-mt-md"
          }, {
            default: _withCtx(() => [
              _createVNode(_component_q_item, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_item_section, { avatar: "" }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_avatar, {
                        color: "primary",
                        "text-color": "white",
                        icon: "alternate_email"
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_item_section, null, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_item_label, {
                        class: "text-monospace text-body1",
                        textContent: _toDisplayString(_ctx.handle)
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_item_label, {
                        caption: "",
                        class: "text-monospace"
                      }, {
                        default: _withCtx(() => [
                          _cache[4] || (_cache[4] = _createTextVNode(" Current key: ", -1 /* CACHED */)),
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.truncate(_ctx.currentPubkey, 14, 6))
                          }, null, 8 /* PROPS */, _hoisted_5),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            round: "",
                            size: "xs",
                            icon: "content_copy",
                            class: "q-ml-xs",
                            onClick: $event => (_ctx.copyText(_ctx.currentPubkey, 'Public key copied'))
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                                  _createTextVNode("Copy full key", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          }))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" Form "),
      (!_ctx.done)
        ? (_openBlock(), _createBlock(_component_q_card, {
            key: 2,
            class: "q-pa-lg q-mt-md"
          }, {
            default: _withCtx(() => [
              _cache[14] || (_cache[14] = _createElementVNode("div", { class: "text-subtitle2 q-mb-sm" }, "New public key", -1 /* CACHED */)),
              _createVNode(_component_q_input, {
                filled: "",
                modelValue: _ctx.form.pubkey,
                "onUpdate:modelValue": $event => ((_ctx.form.pubkey) = $event),
                modelModifiers: { trim: true },
                label: "npub or 64-character hex",
                placeholder: "npub1…",
                error: _ctx.pubkeyState === 'invalid',
                "error-message": "Enter a valid npub or 64-character hex key",
                "hide-bottom-space": ""
              }, {
                append: _withCtx(() => [
                  _createVNode(_component_q_btn, {
                    flat: "",
                    dense: "",
                    round: "",
                    icon: "content_paste",
                    onClick: _ctx.pasteFromClipboard
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[5] || (_cache[5] = [
                          _createTextVNode("Paste from clipboard", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "error"]),
              _createElementVNode("div", _hoisted_6, [
                (_ctx.pubkeyState === 'npub' || _ctx.pubkeyState === 'hex')
                  ? (_openBlock(), _createBlock(_component_q_chip, {
                      key: 0,
                      dense: "",
                      color: "positive",
                      "text-color": "white",
                      icon: "check"
                    }, {
                      default: _withCtx(() => [
                        _createElementVNode("span", {
                          textContent: _toDisplayString(_ctx.pubkeyState === 'npub' ? 'Valid npub' : 'Valid hex key')
                        }, null, 8 /* PROPS */, _hoisted_7)
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : _createCommentVNode("v-if", true)
              ]),
              _createCommentVNode(" Secret: auto-detected or manual "),
              _createElementVNode("div", _hoisted_8, [
                _createElementVNode("div", _hoisted_9, [
                  _cache[7] || (_cache[7] = _createTextVNode(" Rotation secret ", -1 /* CACHED */)),
                  _createVNode(_component_q_icon, {
                    name: "info",
                    size: "xs"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                          _createTextVNode(" A private code from your recovery link that proves you own this identity. ", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                (_ctx.secretFromUrl)
                  ? (_openBlock(), _createBlock(_component_q_banner, {
                      key: 0,
                      rounded: "",
                      dense: "",
                      class: "nip5-banner-success"
                    }, {
                      avatar: _withCtx(() => [
                        _createVNode(_component_q_icon, {
                          name: "check_circle",
                          color: "positive"
                        })
                      ]),
                      default: _withCtx(() => [
                        _cache[8] || (_cache[8] = _createTextVNode(" Recovery link detected. You can proceed. ", -1 /* CACHED */))
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : (_openBlock(), _createBlock(_component_q_input, {
                      key: 1,
                      filled: "",
                      modelValue: _ctx.form.secret,
                      "onUpdate:modelValue": $event => ((_ctx.form.secret) = $event),
                      modelModifiers: { trim: true },
                      label: "Rotation secret",
                      placeholder: "Paste the secret from your saved file",
                      hint: "Paste the separate recovery secret saved at signup."
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
              ]),
              _createCommentVNode(" Diff preview "),
              (_ctx.pubkeyState === 'npub' || _ctx.pubkeyState === 'hex')
                ? (_openBlock(), _createBlock(_component_q_card, {
                    key: 0,
                    flat: "",
                    bordered: "",
                    class: "nip5-surface-soft q-pa-md q-mt-md"
                  }, {
                    default: _withCtx(() => [
                      _cache[11] || (_cache[11] = _createElementVNode("div", { class: "text-subtitle2 q-mb-sm" }, "Review change", -1 /* CACHED */)),
                      _createElementVNode("div", _hoisted_10, [
                        _cache[9] || (_cache[9] = _createElementVNode("div", {
                          class: "col-auto text-caption text-grey-7",
                          style: {"width":"48px"}
                        }, " From ", -1 /* CACHED */)),
                        _createElementVNode("div", _hoisted_11, [
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.truncate(_ctx.currentPubkey, 14, 6))
                          }, null, 8 /* PROPS */, _hoisted_12)
                        ])
                      ]),
                      _createElementVNode("div", _hoisted_13, [
                        _cache[10] || (_cache[10] = _createElementVNode("div", {
                          class: "col-auto text-caption text-grey-7",
                          style: {"width":"48px"}
                        }, " To ", -1 /* CACHED */)),
                        _createElementVNode("div", _hoisted_14, [
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.truncate(_ctx.form.pubkey, 14, 6))
                          }, null, 8 /* PROPS */, _hoisted_15)
                        ])
                      ]),
                      _cache[12] || (_cache[12] = _createElementVNode("div", { class: "text-caption text-grey-7 q-mt-sm" }, " This change is immediate. It cannot be undone without your rotation secret. ", -1 /* CACHED */))
                    ]),
                    _: 1 /* STABLE */
                  }))
                : _createCommentVNode("v-if", true),
              (_ctx.pubkeyState === 'npub' || _ctx.pubkeyState === 'hex')
                ? (_openBlock(), _createBlock(_component_q_banner, {
                    key: 1,
                    rounded: "",
                    dense: "",
                    class: "nip5-banner-warning q-mt-md"
                  }, {
                    avatar: _withCtx(() => [
                      _createVNode(_component_q_icon, { name: "warning" })
                    ]),
                    default: _withCtx(() => [
                      _cache[13] || (_cache[13] = _createTextVNode(" Make sure the new key belongs to a signer you control. Once rotated, your handle can only be reassigned again by using your rotation secret. ", -1 /* CACHED */))
                    ]),
                    _: 1 /* STABLE */
                  }))
                : _createCommentVNode("v-if", true),
              _createElementVNode("div", _hoisted_16, [
                _createVNode(_component_q_btn, {
                  flat: "",
                  color: "grey-7",
                  label: "Cancel",
                  onClick: $event => (_ctx.open('/ext/nostrnames/signup/'+_ctx.domain_id))
                }, null, 8 /* PROPS */, ["onClick"]),
                _createVNode(_component_q_space),
                _createVNode(_component_q_btn, {
                  unelevated: "",
                  color: "primary",
                  icon: "autorenew",
                  label: "Rotate key",
                  loading: _ctx.submitting,
                  disable: !_ctx.canSubmit,
                  onClick: _ctx.rotateKey
                }, null, 8 /* PROPS */, ["loading", "disable", "onClick"])
              ])
            ]),
            _: 1 /* STABLE */
          }))
        : _createCommentVNode("v-if", true),
      _createCommentVNode(" FAQ "),
      (!_ctx.done)
        ? (_openBlock(), _createBlock(_component_q_card, {
            key: 3,
            flat: "",
            bordered: "",
            class: "q-mt-md"
          }, {
            default: _withCtx(() => [
              _createVNode(_component_q_expansion_item, {
                icon: "help_outline",
                label: "What is key rotation?",
                "header-class": "text-weight-medium"
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card_section, { class: "text-caption text-grey-8" }, {
                    default: _withCtx(() => [...(_cache[15] || (_cache[15] = [
                      _createTextVNode(" Key rotation swaps the public key tied to your handle. Your handle, activation date, and expiry stay the same. Other Nostr users will start seeing posts from the new key under the same verified name once their clients refresh (usually a few minutes). ", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              }),
              _createVNode(_component_q_separator),
              _createVNode(_component_q_expansion_item, {
                icon: "vpn_key",
                label: "Where do I find my rotation secret?",
                "header-class": "text-weight-medium"
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card_section, { class: "text-caption text-grey-8" }, {
                    default: _withCtx(() => [...(_cache[16] || (_cache[16] = [
                      _createTextVNode(" The recovery file you saved at signup contains your secret in a separate field. ", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              }),
              _createVNode(_component_q_separator),
              _createVNode(_component_q_expansion_item, {
                icon: "block",
                label: "I lost my recovery link. What now?",
                "header-class": "text-weight-medium"
              }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card_section, { class: "text-caption text-grey-8" }, {
                    default: _withCtx(() => [
                      _cache[17] || (_cache[17] = _createTextVNode(" Without the recovery link there is no way to prove ownership of the handle. Contact the operator of ", -1 /* CACHED */)),
                      _createElementVNode("span", {
                        class: "text-monospace",
                        textContent: _toDisplayString(_ctx.domain)
                      }, null, 8 /* PROPS */, _hoisted_17),
                      _cache[18] || (_cache[18] = _createTextVNode(" directly. They may be able to help if you can prove prior ownership, but this is at their discretion. ", -1 /* CACHED */))
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          }))
        : _createCommentVNode("v-if", true)
    ])
  ]))
}
})()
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
            .split(/\r?\n/)
            .map(s => s.trim().toLowerCase())
            .filter(Boolean)
        )
      ]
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
function makeIndex(baseMixin, info, context) {
  const mapDomain = function (obj) {
    obj.time = Quasar.date.formatDate(new Date(obj.time), 'YYYY-MM-DD HH:mm')
    return obj
  }

  return {
    render: indexView,
    mixins: [baseMixin],
    data: function () {
      return {
        domains: [],
        addresses: [],
        domainRankingBraketOptions: [
          200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000,
          500000, 1000000
        ],
        currencyOptions: [],
        showOnlyActiveAddresses: true,
        domainFilter: null,
        domainsTable: {
          columns: [
            {name: 'domain', align: 'left', label: 'Domain', field: 'domain'},
            {name: 'price', align: 'left', label: 'Price', field: 'cost'},
            {
              name: 'currency',
              align: 'left',
              label: 'Currency',
              field: 'currency'
            },
            {name: 'time', align: 'left', label: 'Created', field: 'time'}
          ],
          pagination: {
            rowsPerPage: 10
          }
        },
        addressesTable: {
          columns: [
            {
              name: 'handle',
              align: 'left',
              label: 'Identity',
              field: 'local_part',
              sortable: true
            },
            {
              name: 'pubkey',
              align: 'left',
              label: 'Public key',
              field: 'pubkey',
              sortable: true
            },
            {
              name: 'status',
              align: 'left',
              label: 'Status',
              field: 'active',
              sortable: true
            },
            {
              name: 'refund',
              align: 'left',
              label: 'Refund owed',
              field: 'reimburse_amount',
              sortable: true
            },
            {
              name: 'time',
              align: 'left',
              label: 'Created',
              field: 'time',
              sortable: true
            }
          ],
          pagination: {
            rowsPerPage: 10,
            page: 1,
            rowsNumber: 10
          },
          serch: ''
        },
        formDialog: {
          show: false,
          data: {}
        },
        domainTab: null,
        addressFormDialog: {
          show: false,
          data: {
            extra: {
              relays: []
            }
          }
        },
        rankingFormDialog: {
          show: false,
          data: {}
        },
        identifierFormDialog: {
          show: false,
          data: {},
          searching: false,
          searched: false,
          notFound: false,
          originalRank: null
        },
        showCloudflareToken: false,
        showLnaddressAdminKey: false,
        settingsFormDialog: {
          show: false,
          data: {}
        },
        qrCodeDialog: {
          show: false,
          data: {}
        },
        lookupDialog: {
          show: false,
          domainId: null,
          domain: '',
          name: '',
          result: '',
          match: false
        }
      }
    },
    methods: {
      resetFormDialog: function () {
        this.formDialog.show = false
        this.domainTab = 'charCount'
        this.formDialog.data = {
          cost_extra: {
            max_years: 1,
            char_count_cost: [],
            rank_cost: []
          }
        }
        this.addressFormDialog.show = false
        this.addressFormDialog.data = {
          relay: '',
          extra: {
            relays: []
          },
          pubkey: '',
          local_part: ''
        }
        this.rankingFormDialog.show = false
        this.rankingFormDialog.data = {
          bucket: 0,
          identifiers: ''
        }
        this.identifierFormDialog.show = false
        this.identifierFormDialog.data = {
          searchText: '',
          bucket: 0,
          identifier: null
        }
        this.identifierFormDialog.searching = false
        this.identifierFormDialog.searched = false
        this.identifierFormDialog.notFound = false
        this.identifierFormDialog.originalRank = null
        this.settingsFormDialog.show = false
        this.qrCodeDialog.show = false
        this.qrCodeDialog.data = {
          payment_request: ''
        }
      },
      closeAddressFormDialog: function () {
        this.resetFormDialog()
      },
      closeFormDialog: function () {
        this.resetFormDialog()
      },
      getDomains: function () {
        var self = this

        LNbits.api
          .request('GET', '/domains?all_wallets=true')
          .then(function (response) {
            self.domains = response.data.map(function (obj) {
              return mapDomain(obj)
            })
          })
      },

      getAddresses: function (props) {
        var self = this
        if (props) {
          self.addressesTable.pagination = props.pagination
        }
        let pagination = self.addressesTable.pagination
        const query = {
          all_wallets: true,
          limit: pagination.rowsPerPage,
          offset: (pagination.page - 1) * pagination.rowsPerPage ?? 0,
          sortby: pagination.sortBy || 'time',
          direction: pagination.descending ? 'desc' : 'asc'
        }
        if (self.addressesTable.search) {
          query.search = self.addressesTable.search
        }
        if (this.showOnlyActiveAddresses) {
          query.active = true
        }
        if (this.domainFilter) {
          query.domain_id = this.domainFilter
        }
        const params = new URLSearchParams(query)

        LNbits.api
          .request('GET', `/addresses/paginated?${params}`)
          .then(function (response) {
            const {data, total} = response.data
            self.addressesTable.pagination.rowsNumber = total
            self.addresses = data.map(function (obj) {
              return mapDomain(obj)
            })
          })
      },
      editAddress: function (address) {
        this.addressFormDialog.show = true
        this.addressFormDialog.data = JSON.parse(JSON.stringify(address))
      },
      addRelayForAddress: function (event) {
        event.preventDefault()
        this.removeRelayForAddress(this.addressFormDialog.data.relay)
        if (this.addressFormDialog.data.relay) {
          this.addressFormDialog.data.extra.relays.push(
            this.addressFormDialog.data.relay
          )
        }
        this.addressFormDialog.data.relay = ''
      },
      removeRelayForAddress: function (relay) {
        this.addressFormDialog.data.extra.relays = (
          this.addressFormDialog.data.extra.relays || []
        ).filter(r => r !== relay)
      },
      saveDomain: function () {
        var data = this.formDialog.data
        var self = this
        const method = this.formDialog.data.id ? 'PUT' : 'POST'

        LNbits.api
          .request(method, '/domain', data)
          .then(function (response) {
            self.domains = self.domains.filter(d => d.id !== response.data.id)
            self.domains.push(mapDomain(response.data))
            self.resetFormDialog()
          })
          .catch(function (error) {
            LNbits.utils.notifyApiError(error)
          })
      },

      deleteDomain: function (domain_id) {
        var self = this
        var domain = _.findWhere(this.domains, {id: domain_id})

        LNbits.utils
          .confirmDialog('Are you sure you want to delete this domain?')
          .onOk(function () {
            LNbits.api
              .request('DELETE', '/domain/' + domain_id)
              .then(function (response) {
                self.domains = self.domains.filter(d => d.id !== domain_id)
              })
              .catch(function (error) {
                LNbits.utils.notifyApiError(error)
              })
          })
      },
      saveAddress: function () {
        var self = this
        var formDialog = this.addressFormDialog
        if (formDialog.data.id) {
          this.updateAddress()
          return
        }
        var domain = _.findWhere(this.domains, {id: formDialog.data.domain_id})

        LNbits.api
          .request(
            'POST',
            '/domain/' + formDialog.data.domain_id + '/address',
            formDialog.data
          )
          .then(function (response) {
            self.resetFormDialog()
            self.getAddresses()
          })
          .catch(function (error) {
            LNbits.utils.notifyApiError(error)
          })
      },
      updateAddress: function () {
        var self = this
        var data = this.addressFormDialog.data
        var domain = _.findWhere(this.domains, {id: data.domain_id})
        return LNbits.api
          .request('PUT', '/domain/' + data.domain_id + '/address/' + data.id, {
            pubkey: data.pubkey,
            relays: data.extra.relays
          })
          .then(function (response) {
            self.resetFormDialog()
            self.getAddresses()
          })
          .catch(function (error) {
            LNbits.utils.notifyApiError(error)
          })
      },
      deleteAddress: function (address_id) {
        var self = this
        var address = _.findWhere(this.addresses, {id: address_id})
        var domain = _.findWhere(this.domains, {id: address.domain_id})

        LNbits.utils
          .confirmDialog('Are you sure you want to delete this address?')
          .onOk(function () {
            LNbits.api
              .request('DELETE', `/domain/${domain.id}/address/${address_id}`)
              .then(function (response) {
                self.addresses = _.reject(self.addresses, function (obj) {
                  return obj.id == address_id
                })
              })
              .catch(function (error) {
                LNbits.utils.notifyApiError(error)
              })
          })
      },
      activateAddress: function (domain_id, address_id) {
        var self = this
        var address = _.findWhere(this.addresses, {id: address_id})
        var domain = _.findWhere(this.domains, {id: address.domain_id})
        LNbits.utils
          .confirmDialog(
            'Are you sure you want to manually activate this address?'
          )
          .onOk(function () {
            return LNbits.api
              .request(
                'PUT',
                '/domain/' + domain_id + '/address/' + address_id + '/activate'
              )
              .then(function (response) {
                if (response.data.active) {
                  self.$q.notify({
                    type: 'positive',
                    message: 'Address activated'
                  })
                }
                self.getAddresses()
              })
              .catch(function (error) {
                LNbits.utils.notifyApiError(error)
              })
          })
      },
      showReimburseInvoice: function (address) {
        if (!address || address.reimburse_amount <= 0) {
          this.$q.notify({
            type: 'warning',
            message: 'Nothing to reimburse.'
          })
          return
        }
        var self = this
        self.$q.notify({
          type: 'positive',
          message: 'Generating reimbursement invoice.'
        })
        return LNbits.api
          .request(
            'GET',
            `/domain/${address.domain_id}` + `/address/${address.id}/reimburse`
          )
          .then(function (response) {
            if (response.data.paid) {
              self.getAddresses()
              return
            }
            self.qrCodeDialog.show = true
            self.qrCodeDialog.data = response.data
          })
          .catch(function (error) {
            LNbits.utils.notifyApiError(error)
          })
      },
      refreshDomainRanking: function (braket) {
        var self = this
        return LNbits.api
          .request('PUT', '/domain/ranking/' + braket)
          .then(function (response) {
            self.$q.notify({
              type: 'positive',
              message: `Top ${braket} identifiers refreshed!`
            })
          })
          .catch(function (error) {
            LNbits.utils.notifyApiError(error)
          })
      },
      addDomainRanking: function () {
        var self = this
        return LNbits.api
          .request(
            'PATCH',
            '/domain/ranking/' + this.rankingFormDialog.data.bucket,
            this.rankingFormDialog.data.identifiers
          )
          .then(function (response) {
            self.$q.notify({
              type: 'positive',
              message: 'Identifiers updated!'
            })
            self.resetFormDialog()
          })
          .catch(function (error) {
            LNbits.utils.notifyApiError(error)
          })
      },
      searchIdentifier: function () {
        var self = this
        const query = (this.identifierFormDialog.data.searchText || '').trim()
        if (!query) return
        self.identifierFormDialog.searching = true
        self.identifierFormDialog.searched = false
        self.identifierFormDialog.notFound = false
        self.identifierFormDialog.data.identifier = null
        return LNbits.api
          .request('GET', '/ranking/search?q=' + encodeURIComponent(query))
          .then(function (response) {
            self.identifierFormDialog.searching = false
            self.identifierFormDialog.searched = true
            if (response.data && response.data.name) {
              self.identifierFormDialog.data.identifier = response.data
              self.identifierFormDialog.originalRank = response.data.rank
            } else {
              self.identifierFormDialog.notFound = true
            }
          })
          .catch(function (error) {
            self.identifierFormDialog.searching = false
            self.identifierFormDialog.searched = true
            self.identifierFormDialog.notFound = true
            LNbits.utils.notifyApiError(error)
          })
      },
      rankLabel: function (rank) {
        const match = this.domainRankingAllOptions.find(o => o.value === rank)
        return match ? match.label : '—'
      },
      pasteBulkIdentifiers: async function () {
        try {
          const text = await navigator.clipboard.readText()
          const current = this.rankingFormDialog.data.identifiers || ''
          this.rankingFormDialog.data.identifiers = current
            ? current.replace(/\s*$/, '') + '\n' + text
            : text
        } catch (e) {
          this.$q.notify({type: 'warning', message: 'Clipboard read blocked'})
        }
      },
      clearBulkIdentifiers: function () {
        this.rankingFormDialog.data.identifiers = ''
      },
      updateIdentifier: function () {
        var self = this
        return LNbits.api
          .request('PUT', '/ranking', {
            name: self.identifierFormDialog.data.identifier.name,
            rank: self.identifierFormDialog.data.identifier.rank
          })
          .then(function (response) {
            self.$q.notify({
              type: 'positive',
              message: 'Identifier updated!'
            })
            self.resetFormDialog()
          })
          .catch(function (error) {
            LNbits.utils.notifyApiError(error)
          })
      },

      fetchSettings: function () {
        var self = this
        return LNbits.api
          .request('GET', '/settings')
          .then(function (response) {
            self.settingsFormDialog.data = response.data
          })
          .catch(function (error) {
            LNbits.utils.notifyApiError(error)
          })
      },
      updateSettings: function () {
        var self = this
        return LNbits.api
          .request('PUT', '/settings', self.settingsFormDialog.data)
          .then(function (response) {
            self.resetFormDialog()
            self.$q.notify({
              type: 'positive',
              message: 'Updated settings'
            })
          })
          .catch(function (error) {
            LNbits.utils.notifyApiError(error)
          })
      },

      domainNameFromId: function (domainId) {
        const domain = this.domains.find(d => d.id === domainId) || {}
        return domain.domain || ''
      },
      addressFullName: function (address) {
        if (!address) {
          return ''
        }
        const domain = this.domainNameFromId(address.domain_id)
        return `${address.local_part}@${domain}`
      },
      exportCSV: function () {
        LNbits.utils.exportCSV(this.domainsTable.columns, this.domains)
      },
      exportAddressesCSV: function () {
        LNbits.utils.exportCSV(this.addressesTable.columns, this.addresses)
      },
      truncate: function (value, head = 10, tail = 6) {
        if (!value) return ''
        if (value.length <= head + tail + 1) return value
        return `${value.slice(0, head)}…${value.slice(-tail)}`
      },
      formatPrice: function (amount, currency) {
        if (amount === null || amount === undefined) return ''
        if (currency === 'sats') {
          return `${Math.round(amount).toLocaleString()} sats`
        }
        return `${Number(amount).toFixed(2)} ${currency || ''}`.trim()
      },
      openLookupTester: function (domainRow) {
        this.lookupDialog.domainId = domainRow.id
        this.lookupDialog.domain = domainRow.domain
        this.lookupDialog.name = ''
        this.lookupDialog.result = ''
        this.lookupDialog.match = false
        this.lookupDialog.show = true
      },
      runLookup: function () {
        const name = (this.lookupDialog.name || '').trim().toLowerCase()
        if (!name) return
        const url =
          `/domain/${this.lookupDialog.domainId}` +
          `/nostr.json?name=${encodeURIComponent(name)}`
        axios
          .get(url)
          .then(res => {
            const data = res.data || {}
            this.lookupDialog.result = JSON.stringify(data, null, 2)
            this.lookupDialog.match = Boolean(
              data.names && Object.keys(data.names).length
            )
          })
          .catch(err => {
            this.lookupDialog.result = `Error: ${
              (err.response && err.response.status) || ''
            } ${(err.response && JSON.stringify(err.response.data)) || err.message}`
            this.lookupDialog.match = false
          })
      },
      copySignupLink: function (domainId) {
        const url = `${origin}/ext/nostrnames/signup/${domainId}`
        this.copyText(url, 'Signup link copied')
      },
      filterByDomain: function (domainId) {
        this.domainFilter = domainId
        this.addressesTable.pagination.page = 1
        this.getAddresses()
        this.$q.notify({
          type: 'info',
          message: 'Filtered identities by domain',
          timeout: 1500
        })
      },
      setDomainFilter: function (domainId) {
        this.domainFilter = domainId
        this.addressesTable.pagination.page = 1
        this.getAddresses()
      },
      statusChip: function (address) {
        if (address.is_locked) {
          return {label: 'Locked', color: 'grey-7'}
        }
        if (address.active) {
          return {label: 'Active', color: 'positive'}
        }
        return {label: 'Pending payment', color: 'warning'}
      }
    },
    watch: {
      'addressesTable.search': {
        handler() {
          const props = {}
          if (this.addressesTable.search) {
            props['search'] = this.addressesTable.search
          }
          this.getAddresses()
        }
      }
    },
    created() {
      this.resetFormDialog()
      if (this.g.user.wallets.length) {
        this.getDomains()
        this.getAddresses()
        if (this.g.user.admin) this.fetchSettings()
      }
      LNbits.api
        .request('GET', '/api/v1/currencies')
        .then(response => {
          this.currencyOptions = ['sats', ...response.data]
        })
        .catch(LNbits.utils.notifyApiError)
    },
    computed: {
      domainOptions: function () {
        return this.domains.map(el => {
          return {
            label: el.domain,
            value: el.id
          }
        })
      },
      lookupUrl: function () {
        if (!this.lookupDialog.domainId || !this.lookupDialog.name) return ''
        const name = this.lookupDialog.name.trim().toLowerCase()
        return (
          `${origin}/api/v1/ext/nostrnames/domain/` +
          `${this.lookupDialog.domainId}/nostr.json?name=${encodeURIComponent(name)}`
        )
      },
      pendingRefundsFormatted: function () {
        const total = (this.addresses || []).reduce(
          (sum, a) => sum + (Number(a.reimburse_amount) || 0),
          0
        )
        return `${Math.round(total).toLocaleString()} sats`
      },
      domainRankingAllOptions: function () {
        const rankings = this.domainRankingBraketOptions.map(r => ({
          value: r,
          label: `Top ${r.toLocaleString()}`
        }))
        return [{value: 0, label: 'Reserved'}].concat(rankings)
      },
      bulkIdentifierStats: function () {
        const raw = this.rankingFormDialog.data.identifiers || ''
        const lines = raw
          .split(/\r?\n/)
          .map(l => l.trim().toLowerCase())
          .filter(Boolean)
        const unique = new Set(lines)
        return {
          total: lines.length,
          unique: unique.size,
          duplicates: lines.length - unique.size
        }
      },
      bulkIdentifierPreview: function () {
        const raw = this.rankingFormDialog.data.identifiers || ''
        const seen = new Set()
        const out = []
        for (const line of raw.split(/\r?\n/)) {
          const v = line.trim().toLowerCase()
          if (!v || seen.has(v)) continue
          seen.add(v)
          out.push(v)
          if (out.length >= 5) break
        }
        return out
      },
      cloudflareConfigured: function () {
        return Boolean(
          this.settingsFormDialog.data &&
          (this.settingsFormDialog.data.cloudflare_access_token ||
            this.settingsFormDialog.data.cloudflare_configured)
        )
      },
      lnaddressConfigured: function () {
        const d = this.settingsFormDialog.data || {}
        return Boolean(
          d.lnaddress_configured ||
          (d.lnaddress_api_endpoint && d.lnaddress_api_admin_key)
        )
      }
    }
  }
}
function makeDomain(baseMixin, info, context) {
  const domain = info
  const RANK_BRACKETS = [
    200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000, 500000,
    1000000
  ]

  // Common length-bracket defaults used by the "Insert common brackets"
  // preset. Matches typical premium pricing where shorter = more expensive.
  const LENGTH_BRACKET_PRESETS = [
    {bracket: 3, multiplier: 8},
    {bracket: 4, multiplier: 4},
    {bracket: 6, multiplier: 2}
  ]

  function normalizeIdentifier(value) {
    return (value || '').toLowerCase().trim()
  }

  function formatAmount(amount, currency) {
    if (amount === null || amount === undefined || isNaN(amount)) return ''
    if (currency === 'sats') {
      return `${Math.round(amount).toLocaleString()} sats`
    }
    return `${Number(amount).toFixed(2)} ${currency || ''}`.trim()
  }

  return {
    render: domainView,
    mixins: [baseMixin],
    data() {
      return {
        currencyOptions: [],
        rankBracketOptions: RANK_BRACKETS.map(r => ({
          label: `Top ${r.toLocaleString()}`,
          value: r
        })),
        domainForm: {
          unlockTransferSecret: false,
          data: domain
        },
        previewName: 'yourname',
        previewRank: 0
      }
    },
    computed: {
      hasCharCountRules() {
        return (
          (this.domainForm.data.cost_extra.char_count_cost || []).length > 0
        )
      },
      hasRankRules() {
        return (this.domainForm.data.cost_extra.rank_cost || []).length > 0
      },
      hasPromotions() {
        return (this.domainForm.data.cost_extra.promotions || []).length > 0
      },
      preview() {
        const base = Number(this.domainForm.data.cost) || 0
        const identifier = normalizeIdentifier(this.previewName)
        const len = identifier.length

        let lengthBonus = 0
        let lengthReason = ''
        for (const item of this.domainForm.data.cost_extra.char_count_cost ||
          []) {
          const bracket = Number(item.bracket) || 0
          const amount = Number(item.amount) || 0
          if (len > 0 && len <= bracket && amount > base) {
            const bonus = amount - base
            if (bonus > lengthBonus) {
              lengthBonus = bonus
              lengthReason = `Names up to ${bracket} characters`
            }
          }
        }

        let rankBonus = 0
        let rankReason = ''
        const rank = Number(this.previewRank) || 0
        if (rank > 0) {
          for (const item of this.domainForm.data.cost_extra.rank_cost || []) {
            const bracket = Number(item.bracket) || 0
            const amount = Number(item.amount) || 0
            if (rank <= bracket && amount > base + lengthBonus) {
              const bonus = amount - (base + lengthBonus)
              if (amount - base > rankBonus) {
                rankBonus = amount - base - lengthBonus
                rankReason = `Top ${bracket.toLocaleString()}`
              }
            }
          }
        }

        const pricePerYear = base + lengthBonus + rankBonus
        return {lengthBonus, lengthReason, rankBonus, rankReason, pricePerYear}
      }
    },
    methods: {
      formatPrice(amount) {
        return formatAmount(amount, this.domainForm.data.currency)
      },
      copySignupLink() {
        const url = `${origin}/ext/nostrnames/signup/${this.domainForm.data.id}`
        this.copyText(url, 'Signup link copied')
      },
      saveDomain: async function () {
        try {
          const result = await LNbits.api.request(
            'PUT',
            '/domain',
            this.domainForm.data
          )
          this.domainForm.data = result.data
          this.$q.notify({type: 'positive', message: 'Domain updated'})
        } catch (error) {
          LNbits.utils.notifyApiError(error)
        }
      },
      addCharCountCost() {
        this.domainForm.data.cost_extra.char_count_cost.push({
          bracket: 4,
          amount: Number(this.domainForm.data.cost) || 1
        })
      },
      removeCharCountCost(index) {
        this.domainForm.data.cost_extra.char_count_cost.splice(index, 1)
      },
      sortCharCountCosts() {
        this.domainForm.data.cost_extra.char_count_cost.sort(
          (a, b) => (Number(a.bracket) || 0) - (Number(b.bracket) || 0)
        )
      },
      insertLengthPresets() {
        const base = Number(this.domainForm.data.cost) || 1
        const existing = new Set(
          (this.domainForm.data.cost_extra.char_count_cost || []).map(i =>
            Number(i.bracket)
          )
        )
        for (const preset of LENGTH_BRACKET_PRESETS) {
          if (!existing.has(preset.bracket)) {
            this.domainForm.data.cost_extra.char_count_cost.push({
              bracket: preset.bracket,
              amount: base * preset.multiplier
            })
          }
        }
        this.sortCharCountCosts()
      },
      addRankCost() {
        this.domainForm.data.cost_extra.rank_cost.push({
          bracket: 1000,
          amount: Number(this.domainForm.data.cost) || 1
        })
      },
      removeRankCost(index) {
        this.domainForm.data.cost_extra.rank_cost.splice(index, 1)
      },
      sortRankCosts() {
        this.domainForm.data.cost_extra.rank_cost.sort(
          (a, b) => (Number(a.bracket) || 0) - (Number(b.bracket) || 0)
        )
      },
      addPromotion() {
        this.domainForm.data.cost_extra.promotions.push({
          code: '',
          buyer_discount_percent: 0,
          referer_bonus_percent: 0,
          selected_referer: ''
        })
      },
      removePromotion(index) {
        this.domainForm.data.cost_extra.promotions.splice(index, 1)
      },
      promoExceedsLimit(item) {
        const discount = Number(item.buyer_discount_percent) || 0
        const bonus = Number(item.referer_bonus_percent) || 0
        return discount + bonus > 100
      }
    },
    created() {
      if (!this.domainForm.data.cost_extra.promotions) {
        this.domainForm.data.cost_extra.promotions = []
      }
      LNbits.api
        .request('GET', '/api/v1/currencies')
        .then(response => {
          this.currencyOptions = ['sats', ...response.data]
        })
        .catch(LNbits.utils.notifyApiError)
    }
  }
}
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
        form: {
          local_part: initialIdentifier || '',
          pubkey: '',
          years: 1,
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
        const params = new URLSearchParams({q, years: this.form.years})
        axios
          .get(`/domain/${this.domain_id}/search?${params}`)
          .then(res => {
            const data = res.data || {}
            if ((data.identifier || '').trim() !== q.toLowerCase()) {
              // Stale response, ignore
              return
            }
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
        // Hand the invoice to the OS protocol handler. Done via a click
        // handler rather than an <a href="lightning:..."> so wallet browser
        // extensions (Alby etc.) don't decorate our markup with their own
        // floating icons.
        if (!this.invoice || !this.invoice.payment_request) return
        this.copyText(this.invoice.payment_request, 'Invoice copied')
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
function makeRotate(baseMixin, info, context) {
  const {
    domain,
    id: domain_id,
    local_part: localPart,
    pubkey: currentPubkey
  } = info
  const {address_id} = context.routeParams,
    secret = ''
  const NPUB_REGEX = /^npub1[023456789acdefghjklmnpqrstuvwxyz]{58,}$/
  const HEX_REGEX = /^[0-9a-f]{64}$/i

  function classifyPubkey(value) {
    if (!value) return 'empty'
    if (NPUB_REGEX.test(value)) return 'npub'
    if (HEX_REGEX.test(value)) return 'hex'
    return 'invalid'
  }

  return {
    render: rotateView,
    mixins: [baseMixin],
    data() {
      return {
        domain,
        domain_id,
        address_id,
        handle: `${localPart}@${domain}`,
        currentPubkey,
        secretFromUrl: Boolean(secret),
        form: {
          pubkey: '',
          secret: secret || ''
        },
        submitting: false,
        done: false
      }
    },
    computed: {
      pubkeyState() {
        return classifyPubkey(this.form.pubkey)
      },
      canSubmit() {
        const valid = this.pubkeyState === 'npub' || this.pubkeyState === 'hex'
        return valid && Boolean(this.form.secret) && !this.submitting
      }
    },
    methods: {
      truncate(value, head = 12, tail = 6) {
        if (!value) return ''
        if (value.length <= head + tail + 1) return value
        return `${value.slice(0, head)}…${value.slice(-tail)}`
      },
      async pasteFromClipboard() {
        try {
          const text = await navigator.clipboard.readText()
          this.form.pubkey = (text || '').trim()
        } catch (e) {
          this.$q.notify({type: 'warning', message: 'Clipboard access denied'})
        }
      },
      rotateKey() {
        if (!this.canSubmit) return
        this.submitting = true
        axios
          .put(`/domain/${this.domain_id}/address/${this.address_id}/rotate`, {
            pubkey: this.form.pubkey,
            secret: this.form.secret
          })
          .then(() => {
            this.done = true
            this.$q.notify({
              type: 'positive',
              message: 'Your public key has been updated.'
            })
          })
          .catch(LNbits.utils.notifyApiError)
          .finally(() => {
            this.submitting = false
          })
      }
    }
  }
}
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
    if (domain_id) view = makeDomain(baseMixin, await call(api), context)
    else {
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
