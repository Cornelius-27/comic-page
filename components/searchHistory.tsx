'use client';
import React, { useEffect, useState } from 'react';

interface SearchHistoryItem {
  id: number;
  query: string;
  count: number;
  updatedAt: string;
}

export default function SearchHistoryList() {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/db/search-history');
      const data = await res.json();
      setHistory(data.history || []);
    } catch (err) {
      console.error('Error fetching search history:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Lagi cari riwayat pencarian...</p>;
  if (history.length === 0) return <p>Belum pernah cari komik nih 🤔</p>;

  return (
    <div style={{ marginTop: 24 }}>
      <h3>Riwayat Pencarian</h3>
      <ul style={{ padding: 0, listStyle: 'none', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {history.map((item) => (
          <li key={item.id} style={{ background: '#ffe0b2', borderRadius: 12, padding: '6px 12px', fontSize: 14 }}>
            🔎 {item.query} <span style={{ fontSize: 12, color: '#666' }}>({item.count}x)</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
