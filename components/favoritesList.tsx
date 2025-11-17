'use client';
import React, { useEffect, useState } from 'react';

interface FavoriteComic {
  id: number;
  marvelId: number;
  title: string;
  thumbnail?: string;
}

export default function FavoritesList() {
  const [favorites, setFavorites] = useState<FavoriteComic[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/db/favorites');
      const data = await res.json();
      setFavorites(data.favorites || []);
    } catch (err) {
      console.error('Error fetching favorites:', err);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (marvelId: number) => {
    try {
      await fetch('/api/db/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ marvelId, action: 'remove' }),
      });
      fetchFavorites();
    } catch (err) {
      console.error('Error removing favorite:', err);
    }
  };

  if (loading) return <p>Lagi ngambil favorit...</p>;
  if (favorites.length === 0) return <p>Belum ada komik favorit nih 😅</p>;

  return (
    <div>
      <h3>Favorit Kamu ({favorites.length})</h3>
      <ul style={{ padding: 0, listStyle: 'none' }}>
        {favorites.map((fav) => (
          <li key={fav.id} style={{ marginBottom: 12 }}>
            {fav.thumbnail && (
              <img src={fav.thumbnail} alt={fav.title} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 6, marginRight: 8 }} />
            )}
            <span style={{ fontWeight: 'bold' }}>{fav.title}</span>
            <button
              onClick={() => removeFavorite(fav.marvelId)}
              style={{ marginLeft: 8, background: '#ff9800', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 13, padding: '2px 8px' }}
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
