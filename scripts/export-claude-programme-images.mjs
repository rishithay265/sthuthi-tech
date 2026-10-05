import { createRequire } from "node:module"
import { mkdir, readFile, access } from "node:fs/promises"
import { dirname } from "node:path"

const runtime = process.env.STHUTHI_MEDIA_RUNTIME
if (!runtime) throw new Error("Set STHUTHI_MEDIA_RUNTIME to the bundled Node package directory.")
const sharp = createRequire(`${runtime}/package.json`)("sharp")
const { images } = JSON.parse(await readFile("public/art/claude-programmes/image-manifest.json", "utf8"))
const replaceKeys = new Set(process.argv.slice(2))
for (const key of replaceKeys) {
  if (!images.some(image => image.key === key)) throw new Error(`Unknown image key: ${key}`)
}
for (const image of images) {
  // Existing deliverables are never replaced implicitly.
  try { await access(image.path); if (!replaceKeys.has(image.key)) { console.log(`Preserved ${image.path}`); continue } } catch (error) {
    if (error.code !== "ENOENT") throw error
  }
  await mkdir(dirname(image.path), { recursive: true })
  await sharp(image.generatedSource).resize(image.width, image.height, { fit: "fill" })
    .flatten({ background: "#F5F3EE" }).png().toFile(image.path)
  console.log(image.path)
}
