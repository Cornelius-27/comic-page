import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const comicId = parseInt(params.id);
  const { title, price, stock, text } = await request.json(); 

  try {
    const updatedComic = await prisma.comicListing.update({
      where: { id: comicId },
      data: {
        title: title,
        price: parseFloat(price),
        stock: parseInt(stock),
        description: text,
      },
    });
    return NextResponse.json(updatedComic, { status: 200 });
  } catch (error) {
    console.error("PUT Error:", error);
    return NextResponse.json({ error: "Gagal mengupdate komik." }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const comicId = parseInt(params.id);
  try {
    await prisma.comicListing.delete({
      where: { id: comicId },
    });
    return NextResponse.json({ message: "Komik berhasil dihapus" }, { status: 200 });
  } catch (error) {
    console.error("DELETE Error:", error);
    return NextResponse.json({ error: "Gagal menghapus komik." }, { status: 500 });
  }
}