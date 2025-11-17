"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import MarvelList from '../explore/marvelList';

export default function MarvelPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState(query);
  const [comics, setComics] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 500);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (debounced) params.set('titleStartsWith', debounced);
        params.set('limit', '30');
        const res = await fetch(`/api/marvel?${params.toString()}`);
        if (!res.ok) throw new Error('Gagal mem-fetch data dari server');
        const json = await res.json();
        const results = json.data?.results ?? [];
        const mapped = results.map((c: any) => ({
          id: c.id,
          title: c.title,
          thumbnail: c.thumbnail ? `${c.thumbnail.path}.${c.thumbnail.extension}` : null,
          description: c.description,
        }));
        setComics(mapped);
      } catch (e: any) {
        setError(e?.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [debounced]);

  return (
    <main style={{ padding: 24 }}>
      <button 
        onClick={() => router.back()} 
        style={{ 
          padding: '8px 16px', 
          marginBottom: 16, 
          backgroundColor: '#6c757d', 
          color: 'white', 
          border: 'none', 
          borderRadius: 4, 
          cursor: 'pointer',
          fontSize: 14
        }}
      >
        ← Kembali
      </button>
      <h1>Marvel Comics</h1>
      <p style={{ color: '#666', fontSize: 14 }}>
        📌 Saat ini menggunakan <strong>mock data lokal</strong>. 
        Untuk menggunakan data real Marvel API, tambahkan <code>MARVEL_PUBLIC_KEY</code> dan <code>MARVEL_PRIVATE_KEY</code> ke file <code>.env.local</code>.
      </p>
      <div style={{ marginBottom: 12 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Contoh: Spider, Avengers, Iron, Thor"
          style={{ padding: 8, width: '100%', maxWidth: 480 }}
        />
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <MarvelList comics={comics} />
    </main>
  );
}
