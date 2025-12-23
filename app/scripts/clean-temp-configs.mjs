import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appDir = path.resolve(__dirname, '..');
const patterns = ['app.config.timestamp_*.js', 'vite.config.timestamp_*.js'];
const tempDir = path.join(appDir, 'dist', '.tmp');

async function ensureTempDir() {
  await fs.mkdir(tempDir, { recursive: true });
}

async function cleanFiles() {
  const entries = await fs.readdir(appDir);
  const targets = entries.filter((name) =>
    patterns.some((pattern) => {
      const [prefix, suffix] = pattern.split('*');
      return name.startsWith(prefix) && name.endsWith(suffix);
    })
  );

  await Promise.all(
    targets.map(async (file) => {
      const src = path.join(appDir, file);
      const dest = path.join(tempDir, file);
      try {
        await fs.rename(src, dest);
      } catch {
        // If move fails, fall back to delete to keep app/ clean.
        await fs.unlink(src).catch(() => {});
      }
    })
  );

  return targets;
}

async function run() {
  await ensureTempDir();
  const removed = await cleanFiles();
  if (removed.length) {
    console.log(`Moved temp config files to dist/.tmp: ${removed.length}`);
  }
}

run().catch((err) => {
  console.error('clean-temp-configs failed', err);
  process.exitCode = 1;
});

