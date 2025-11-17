import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function NotFound() {

  return (
    <div style={{ 
        textAlign: 'center', 
        padding: '50px', 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center',
        backgroundColor: '#16162C', 
        color: '#E0E0E0',
        fontFamily: 'sans-serif'
    }}>
      <h1 style={{ 
          fontSize: '6rem', 
          color: '#FFD700', 
          textShadow: '3px 3px #E94560' 
      }}>
        404
      </h1>
      <h2 style={{ marginBottom: '20px', color: '#FFD700' }}>
        TIDAK ADA DI UNIVERSE INI!
      </h2>
      <p style={{ fontSize: '1.2rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
        Halaman komik atau rute yang Anda cari mungkin telah diubah oleh Doctor Strange. Coba kembali ke tempat aman.
      </p>
      <Link href="/" style={{ 
          textDecoration: 'none', 
          backgroundColor: '#E94560', 
          color: '#FFFFFF', 
          fontSize: '1.1rem',
          padding: '12px 25px',
          borderRadius: '8px',
          display: 'inline-block',
          fontWeight: 'bold',
          transition: 'background-color 0.3s'
      }}>
        Kembali ke Beranda
      </Link>
    </div>
  );
}