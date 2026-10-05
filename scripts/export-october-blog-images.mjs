import { createRequire } from "node:module"
import { mkdir, readFile } from "node:fs/promises"
import { dirname } from "node:path"

const runtime = process.env.STHUTHI_MEDIA_RUNTIME
if (!runtime) throw new Error("Set STHUTHI_MEDIA_RUNTIME to the bundled Node package directory.")
const require = createRequire(`${runtime}/package.json`)
const sharp = require("sharp")
const manifest = JSON.parse(await readFile("public/blog/october-image-manifest.json", "utf8"))
for (const image of manifest.images) {
  await mkdir(dirname(image.path), { recursive: true })
  await sharp(image.generatedSource).resize(image.width, image.height, { fit: "fill" })
    .flatten({ background: "#F5F3EE" }).png().toFile(image.path)
  console.log(image.path)
}
