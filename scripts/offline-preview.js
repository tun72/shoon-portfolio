// Make an additional preview for opening from Finder. Keep the regular Vite build intact.
import { readFile, writeFile } from 'node:fs/promises'
import { profile } from '../src/content.js'

const output = new URL('../dist/', import.meta.url)
const readText = path => readFile(new URL(path, output), 'utf8')
const html = await readText('index.html')
const scriptTag = html.match(/<script [^>]*src="([^"]+\.js)"[^>]*><\/script>/)
const styleTag = html.match(/<link [^>]*href="([^"]+\.css)"[^>]*>/)
if (!scriptTag || !styleTag) throw new Error('Expected one Vite script and stylesheet')
// Browsers can ignore the download attribute between two local file URLs.
const pdf = await readFile(new URL(profile.resume, output))
const bundle = await readText(scriptTag[1])
if (!bundle.includes(profile.resume)) throw new Error('Could not find the résumé link in the bundle')
const script = bundle.replaceAll(profile.resume, 'data:application/pdf;base64,' + pdf.toString('base64'))
const style = await readText(styleTag[1])
let offlineStyle = style
for (const [match, resource] of style.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)) {
  const data = await readFile(new URL(resource, new URL(styleTag[1], output)))
  offlineStyle = offlineStyle.replace(match, 'url(data:font/woff2;base64,' + data.toString('base64') + ')')
}
const preview = html
  .replace(scriptTag[0], '')
  .replace(styleTag[0], () => '<style>' + offlineStyle + '</style>')
  .replace('</body>', () => '<script type="module">' + script.replaceAll('</script>', '<\\/script>') + '</script></body>')
await writeFile(new URL('preview.html', output), preview)
