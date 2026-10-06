import { createRequire } from "node:module"
import { mkdir, readFile, access } from "node:fs/promises"
import { dirname } from "node:path"

const runtime = process.env.STHUTHI_MEDIA_RUNTIME
if (!runtime) throw new Error("Set STHUTHI_MEDIA_RUNTIME to the bundled Node package directory.")
const sharp = createRequire(`${runtime}/package.json`)("sharp")
const manifestPath = process.argv[2] ?? "public/blog/claude-guide-image-manifest.json"
const { images } = JSON.parse(await readFile(manifestPath, "utf8"))
for (const image of images) {
  try {
    await access(image.path)
    console.log(`Preserved ${image.path}`)
    continue
  } catch (error) {
    if (error.code !== "ENOENT") throw error
  }
  await mkdir(dirname(image.path), { recursive: true })
  await sharp(image.generatedSource).resize(image.width, image.height, { fit: "fill" })
    .flatten({ background: "#F5F3EE" }).png().toFile(image.path)
  console.log(image.path)
}
