const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const FF = require('ffmpeg-static');
const DIR = __dirname;
const OUT = path.join(DIR, '..'); // brag-output
const FR = path.join(DIR, 'frames');

// 1. poster = the settled final frame (627)
const poster = path.join(FR, 'frame_0627.png');
if (!fs.existsSync(poster)) throw new Error('missing poster source frame 0627');
fs.copyFileSync(poster, path.join(OUT, 'brag.jpg'));

// 2. bake poster in as frame 0 (replaces, not adds)
fs.copyFileSync(poster, path.join(FR, 'frame_0000.png'));

// 3. encode
const mp4 = path.join(OUT, 'brag.mp4');
execSync(
  `"${FF}" -y -framerate 30 -i "${path.join(FR, 'frame_%04d.png')}" -i "${path.join(DIR, 'audio.wav')}" ` +
  `-c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -c:a aac -b:a 192k -movflags +faststart -shortest "${mp4}"`,
  { stdio: 'inherit', shell: true }
);

// 4. verify: 630 frames @30fps = 21.0s — decode all, read frame count from stderr
const probe = execSync(
  `"${FF}" -i "${mp4}" -f null - 2>&1 | tr -d '\r' | grep -oE 'frame=[0-9]+' | tail -1`, { shell: true }).toString();
console.log('decode check:', probe.trim() || '(frame counter not captured)');
const size = fs.statSync(mp4).size;
console.log(`brag.mp4 = ${(size / 1e6).toFixed(2)} MB`);
