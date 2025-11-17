import { NextResponse } from 'next/server';
import crypto from 'crypto';

const MOCK_COMICS = [
  { id: 1, title: 'Spider-Man: Amazing Fantasy', description: 'The origin of Spider-Man', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
  { id: 2, title: 'Spider-Man: Web of Shadows', description: 'Spider-Man faces his darkest challenge', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
  { id: 3, title: 'The Avengers #1', description: 'Earth\'s Mightiest Heroes unite', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
  { id: 4, title: 'The Avengers: Endgame', description: 'The epic conclusion to the Infinity Saga', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
  { id: 5, title: 'Iron Man: Origin', description: 'Tony Stark becomes Iron Man', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
  { id: 6, title: 'Thor: Ragnarok', description: 'The God of Thunder faces his greatest enemy', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
  { id: 7, title: 'Captain America: The Winter Soldier', description: 'Cap faces his past', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
  { id: 8, title: 'Black Panther: Wakanda Forever', description: 'The King of Wakanda protects his realm', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
  { id: 9, title: 'Doctor Strange: Mystic Arts', description: 'The Master of the Mystic Arts begins', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
  { id: 10, title: 'Guardians of the Galaxy Vol. 1', description: 'A ragtag team of misfits save the galaxy', thumbnail: { path: 'https://i.pinimg.com/736x/d3/b4/0e/d3b40ecfa4bcd55d4ac5c92f90e0f5d4', extension: 'jpg' } },
];

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const titleStartsWith = searchParams.get('titleStartsWith') || '';
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');

    const publicKey = process.env.MARVEL_PUBLIC_KEY;
    const privateKey = process.env.MARVEL_PRIVATE_KEY;

    // Use mock data if keys are not available
    if (!publicKey || !privateKey) {
      console.log('Using mock data (no API keys provided)');
      
      let filtered = MOCK_COMICS;
      if (titleStartsWith) {
        filtered = MOCK_COMICS.filter(c => 
          c.title.toLowerCase().includes(titleStartsWith.toLowerCase())
        );
      }

      const sliced = filtered.slice(offset, offset + limit);
      
      return NextResponse.json({
        data: {
          results: sliced,
          total: filtered.length,
          count: sliced.length,
        }
      });
    }

    // Use real API if keys are available
    const ts = Date.now().toString();
    const hash = crypto.createHash('md5').update(ts + privateKey + publicKey).digest('hex');

    const params = new URLSearchParams({
      ts,
      apikey: publicKey,
      hash,
      limit: limit.toString(),
      offset: offset.toString(),
    });

    if (titleStartsWith) params.append('titleStartsWith', titleStartsWith);

    const url = `https://gateway.marvel.com/v1/public/comics?${params.toString()}`;

    const resp = await fetch(url);
    const data = await resp.json();
    return NextResponse.json(data);
  } catch (err: any) {
    console.error('Marvel API error:', err);
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}
