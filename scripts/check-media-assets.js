import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const videoPath = fileURLToPath(
  new URL('../public/assets/video/owlytical-ai-agents-720p.mp4', import.meta.url),
);
const videoHeader = readFileSync(videoPath).subarray(0, 100).toString('utf8');

if (videoHeader.startsWith('version https://git-lfs.github.com/spec/v1')) {
  console.error(
    'The hero video is a Git LFS pointer. Store this asset in Git directly before deploying.',
  );
  process.exitCode = 1;
}
