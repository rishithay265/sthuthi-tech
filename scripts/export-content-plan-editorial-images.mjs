import {createRequire} from 'node:module';
import {readFile,mkdir,rename,access} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
const runtime=process.env.STHUTHI_MEDIA_RUNTIME;
if(!runtime)throw new Error('Set STHUTHI_MEDIA_RUNTIME to the bundled Node packages.');
const sharp=createRequire(`${runtime}/package.json`)('sharp');
const {images}=JSON.parse(await readFile('public/blog/content-plan-editorial-manifest.json','utf8'));
for(const image of images){
  await mkdir(dirname(image.path),{recursive:true});
  await sharp(image.generatedSource).resize(image.width,image.height,{fit:'contain',background:'#F5F3EE'}).flatten({background:'#F5F3EE'}).png().toFile(image.path);
  const m=await sharp(image.path).metadata();
  if(m.width!==image.width||m.height!==image.height)throw new Error(`Wrong dimensions: ${image.path}`);
  console.log(image.path);
}
// Remove only the five superseded placeholder covers from public delivery.
// Retain a recoverable copy outside public; shared artwork remains untouched.
for(const image of images.filter(x=>x.name==='featured')){
  const old=resolve('public/blog',image.slug,'featured.png');
  const archived=resolve('output/archived-article-placeholders-2026-10-15',image.slug,'featured.png');
  try{await access(old);}catch(e){if(e.code==='ENOENT')continue;throw e;}
  try{await access(archived);throw new Error(`Archive already exists: ${archived}`);}catch(e){if(e.code!=='ENOENT')throw e;}
  await mkdir(dirname(archived),{recursive:true});await rename(old,archived);
  console.log(`Archived placeholder: ${image.slug}`);
}
