// Generates the promo's background music with the ElevenLabs Music API.
// Run with `npm run audio -- <style>` (reads ELEVENLABS_API_KEY from .env).
// Writes public/music/bond-promo-<style>.mp3. MUSIC in src/BondPromo.tsx picks
// which file the video plays. Each run uses ElevenLabs credits.
import { mkdir, writeFile } from 'node:fs/promises';

// The video is 1430 frames at 30 fps, about 47.7 s. Ask for a little extra; the
// composition fades it out at the end.
const LENGTH_MS = 49000;

// Steer away from the stock-music sound (ukulele, glockenspiel, whistling, claps).
const AVOID = 'Not corporate, not stock or royalty-free sounding: no ukulele, glockenspiel, whistling or handclaps. Do not imitate any existing film theme. No vocals.';

const STYLES = {
  // Retro secret-agent swagger, a nod to the app's name.
  spy: [
    'Cheeky, swaggering retro spy-soul groove: 1960s secret-agent lounge colliding with modern neo-soul and hip-hop drums, around 100 BPM.',
    'Twangy reverb-drenched baritone guitar riff, punchy muted brass stabs, fat walking bass, dusty breakbeat drums, vintage organ swells.',
    'Confident, flirtatious and mischievous, like a suave agent winking at the camera. A big memorable riff that returns throughout.',
    'Opens with just the guitar riff and a hi-hat, the full band kicks in around 4 seconds, and it ends on a dramatic brass hit.',
    'Mixed loud, warm and punchy like a modern film trailer.',
  ],
  // Glossy night-out pop, the dating-app side.
  pop: [
    'Glossy, confident modern pop-house track that sounds like a viral hit, around 122 BPM.',
    'Deep rubbery bassline, crisp four-on-the-floor kick with swung hi-hats, filtered disco chord stabs, a catchy plucked synth topline.',
    'Flirty, stylish, Friday-night energy, like getting a match notification on the way out.',
    'Starts with filtered chords for a few seconds, then a satisfying drop into the full groove, a lift halfway through, and a clean stop on the last beat.',
    'Punchy, polished, radio-ready mix.',
  ],
  // Minimal, quirky tech-launch indie, like a phone or laptop ad.
  apple: [
    'Minimal, confident, quirky indie-electronic track in the style of a premium tech product launch advert, around 118 BPM.',
    'Very clean and sparse with lots of space: a bouncy staccato piano or muted guitar hook, a rubbery synth bass, crisp finger snaps and a tight kick,',
    'playful little synth blips, and a joyful wordless hook that sticks in your head after one listen.',
    'Optimistic, witty and effortlessly cool rather than epic. Every sound is precise and deliberate.',
    'Starts with just the hook for a few seconds, adds drums and bass, builds to a bright, full, euphoric chorus around 25 seconds, and ends on a crisp final hit.',
    'Pristine, modern, expensive-sounding mix.',
  ],
};

const style = process.argv[2];
if (!STYLES[style]) {
  console.error(`Pick a style: npm run audio -- <${Object.keys(STYLES).join('|')}>`);
  process.exit(1);
}

const key = process.env.ELEVENLABS_API_KEY;
if (!key) {
  console.error('ELEVENLABS_API_KEY is missing. Add it to promo-video/.env.');
  process.exit(1);
}

const prompt = [...STYLES[style], AVOID].join(' ');

const res = await fetch('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', {
  method: 'POST',
  headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
  body: JSON.stringify({ prompt, music_length_ms: LENGTH_MS, force_instrumental: true }),
});

if (!res.ok) {
  console.error(`ElevenLabs returned ${res.status}: ${await res.text()}`);
  process.exit(1);
}

await mkdir('public/music', { recursive: true });
const out = `public/music/bond-promo-${style}.mp3`;
await writeFile(out, Buffer.from(await res.arrayBuffer()));
console.log(`Saved ${out}`);
