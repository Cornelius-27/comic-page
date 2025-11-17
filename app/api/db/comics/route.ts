// app/api/comics/route.ts
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

// GET: Membaca semua daftar komik
export async function GET() {
  try {
    const comics = await prisma.comicListing.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(comics, { status: 200 });
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json({ error: "Gagal mengambil daftar komik." }, { status: 500 });
  }
}

// POST: Membuat listing komik baru (CREATE)
export async function POST(request: Request) {
  try {
    const { title, price, stock, image, text } = await request.json();

    const newComic = await prisma.comicListing.create({
      data: {
        title: title,
        price: parseFloat(price),
        stock: parseInt(stock),
        imagePath: image, 
        description: text,
      },
    });

    return NextResponse.json(newComic, { status: 201 });
  } catch (error) {
    console.error("POST Error:", error);
    return NextResponse.json({ error: "Gagal membuat listing komik baru." }, { status: 500 });
  }
}