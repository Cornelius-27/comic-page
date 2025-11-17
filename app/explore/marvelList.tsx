"use client";
import React from 'react';

export default function MarvelList({ comics }: { comics: any[] }) {
  if (!comics || comics.length === 0) {
    return <p>Komik nggak ketemu, coba kata lain deh!</p>;
  }

  return (
    <ul>
      {comics.map((c) => (
        <li key={c.id}>
          {c.thumbnail && (
            <img src={c.thumbnail} alt={c.title} style={{ width: 60, height: 60, objectFit: 'cover', marginRight: 8 }} />
          )}
          <span style={{ fontWeight: 'bold' }}>{c.title}</span>
          <span style={{ marginLeft: 8, fontSize: 12, color: '#888' }}>{c.description ? (c.description.length > 60 ? c.description.slice(0, 60) + '...' : c.description) : 'No desc.'}</span>
        </li>
      ))}
    </ul>
  );
}
