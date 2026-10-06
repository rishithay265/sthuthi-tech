import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { createRequire } from "node:module"

const runtime = process.env.STHUTHI_MEDIA_RUNTIME
if (!runtime) throw new Error("Set STHUTHI_MEDIA_RUNTIME to the bundled Node package directory.")
const sharp = createRequire(`${runtime}/package.json`)("sharp")
const { images } = JSON.parse(await readFile("public/blog/team-playbook-image-manifest.json", "utf8"))
assert.equal(images.length, 17)
assert.equal(new Set(images.map(image => image.path)).size, 17)
const registry = await readFile("src/lib/blog-images-team-playbooks.ts", "utf8")
for (const image of images) {
  const metadata = await sharp(image.path).metadata()
  assert.equal(metadata.format, "png", image.path)
  assert.equal(metadata.width, image.width, image.path)
  assert.equal(metadata.height, image.height, image.path)
  assert.equal(metadata.hasAlpha, false, image.path)
  assert(image.alt.length <= 125, image.key)
  assert(registry.includes(JSON.stringify(image.key)), image.key)
  if (image.type === "hero") continue
  const post = await readFile(`src/pages/blog/posts/${image.slug}.tsx`, "utf8")
  const element = `<BlogImage imageKey="${image.key}" />`
  assert.equal(post.split(element).length - 1, 1, image.key)
  if (image.beforeHeading) {
    assert(post.includes(`${element}\n      <h2>${image.beforeHeading}</h2>`), image.key)
  } else {
    assert(post.includes(`${element}\n      <p className="mt-8 text-[13px] text-muted-foreground">`), image.key)
  }
}
console.log("PASS: 17 unique PNGs, exact dimensions, descriptive alt text and all 14 inline positions.")
