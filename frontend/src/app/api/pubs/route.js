import { readFile } from 'fs/promises';
import path from 'path';

// Prefer repo data/ (local dev); fallback to public/ for Vercel (root = frontend only)
function dataPaths() {
  const cwd = process.cwd();
  return [
    path.join(cwd, '..', 'data', 'storage', 'pubs_merged.json'),
    path.join(cwd, 'public', 'pubs_merged.json'),
  ];
}

export async function GET(request) {
  for (const filePath of dataPaths()) {
    try {
      const raw = await readFile(filePath, 'utf8');
      const data = JSON.parse(raw);
      const list = Array.isArray(data) ? data : [];
      const all = request.nextUrl?.searchParams?.get('all') === '1';
      const result = all ? list : list.filter((p) => p.insurable === true);
      return Response.json(result);
    } catch (_) {}
  }
  return Response.json([], { status: 200 });
}
