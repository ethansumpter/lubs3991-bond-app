// Copies the assets the promo video uses from elsewhere in the repo into public/.
// Run with `npm run sync-assets` after the app screenshots, icon or fonts change.
//   - ../brand/app-screenshots/IMG_*.PNG  → public/screens/img_*.png (8-bit sRGB;
//     the originals are 16-bit, which Remotion renders slowly)
//   - ../bond-app/assets/icon.png         → public/logo/app-icon.png
//   - Lexend from @expo-google-fonts/lexend (the same package the app uses)
//                                         → public/fonts/
// public/crops/ is cut by hand from the screenshots, so it isn't touched.
import { copyFile, mkdir, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const repo = path.resolve(root, '..');
const pub = (...parts) => path.join(root, 'public', ...parts);

// Screenshots
const shots = path.join(repo, 'brand/app-screenshots');
await mkdir(pub('screens'), { recursive: true });
const pngs = (await readdir(shots)).filter((f) => /\.png$/i.test(f)).sort();
for (const file of pngs) {
  const out = pub('screens', file.toLowerCase());
  await sharp(path.join(shots, file)).toColourspace('srgb').png().toFile(out);
  console.log(`screens/${file.toLowerCase()}`);
}

// App icon
await mkdir(pub('logo'), { recursive: true });
await copyFile(path.join(repo, 'bond-app/assets/icon.png'), pub('logo', 'app-icon.png'));
console.log('logo/app-icon.png');

// Fonts: the weights src/fonts.ts loads.
const lexend = path.dirname(createRequire(import.meta.url).resolve('@expo-google-fonts/lexend/package.json'));
await mkdir(pub('fonts'), { recursive: true });
for (const weight of ['400Regular', '500Medium', '600SemiBold', '700Bold']) {
  const file = `Lexend_${weight}.ttf`;
  await copyFile(path.join(lexend, weight, file), pub('fonts', file));
  console.log(`fonts/${file}`);
}

console.log(`\nSynced ${pngs.length} screenshots, the app icon and 4 font weights.`);
