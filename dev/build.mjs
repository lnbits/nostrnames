import {compile} from '@vue/compiler-dom'
import {readFileSync, writeFileSync} from 'node:fs'

const read = path => readFileSync(path, 'utf8')
let source = ''
for (const name of ['index', 'domain', 'signup', 'rotate']) {
  const {code} = compile(read('dev/templates/' + name + '.html'), {
    mode: 'function',
    prefixIdentifiers: true,
    hoistStatic: true
  })
  source += 'const ' + name + 'View = (()=>{\n' + code + '\n})()\n'
}
source += read('dev/bridge.js')
for (const name of ['index', 'domain', 'signup', 'rotate', 'app'])
  source += read('dev/' + name + '.js')
writeFileSync('static/app.js', source)
