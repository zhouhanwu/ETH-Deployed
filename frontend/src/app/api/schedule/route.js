import { readFile } from 'fs/promises';
import path from 'path';

// Prefer repo data/ (local dev); fallback to public/ for Vercel
function schedulePaths() {
  const cwd = process.cwd();
  return [
    path.join(cwd, '..', 'data', 'config', 'schedule.json'),
    path.join(cwd, 'public', 'schedule.json'),
  ];
}

const defaultSchedule = { sources: [], merge_script: 'jobs/run.js', merge: '' };

export async function GET() {
  for (const filePath of schedulePaths()) {
    try {
      const raw = await readFile(filePath, 'utf8');
      const data = JSON.parse(raw);
      return Response.json(data);
    } catch (_) {}
  }
  return Response.json(defaultSchedule, { status: 200 });
}
