'use client'
import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { Container, Row, Col } from 'react-bootstrap';


const ComicForm = ({ onAddComic }) => {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [image, setImage] = useState('');
    const [imagePreview, setImagePreview] = useState('');
    const [text, setText] = useState('');

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!title || !price || !stock) {
            alert("Judul, Harga, dan Stok harus diisi.");
            return;
        }

        const newComic = {
            title,
            price: parseFloat(price),
            stock: parseInt(stock),
            image: image || "/images/default-comic.jpg", 
            text: text || "Deskripsi belum diisi."
        };

        onAddComic(newComic);
        setTitle('');
        setPrice('');
        setStock('');
        setImage('');
        setImagePreview('');
        setText('');
        document.getElementById('imageUpload').value = ''; 
    };

    return (
        <Card className="mb-5 p-4 shadow">
            <h3 className="mb-4 text-center">Jual Komik Anda</h3>
            <Form onSubmit={handleSubmit}>
                <Row>
                    <Col md={6}>
                        <Form.Group className="mb-3">
                            <Form.Label>Judul Komik</Form.Label>
                            <Form.Control type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Misal: Action Comics #1" required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Harga (IDR)</Form.Label>
                            <Form.Control type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Misal: 50000" min="1" required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Stok</Form.Label>
                            <Form.Control type="number" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Misal: 5" min="0" required />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group className="mb-3">
                            <Form.Label>Upload Gambar (Opsional)</Form.Label>
                            <Form.Control 
                                id="imageUpload"
                                type="file" 
                                accept="image/*"
                                onChange={handleImageUpload}
                                placeholder="Pilih gambar dari device Anda" 
                            />
                            {imagePreview && (
                                <div className="mt-3">
                                    <img 
                                        src={imagePreview} 
                                        alt="Preview" 
                                        style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '5px' }}
                                    />
                                </div>
                            )}
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Deskripsi Singkat (Opsional)</Form.Label>
                            <Form.Control as="textarea" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Jelaskan kondisi komik Anda." />
                        </Form.Group>
                    </Col>
                </Row>
                <div className="d-grid gap-2 mt-3">
                    <Button variant="success" type="submit">
                        Tambah ke Daftar Jual
                    </Button>
                </div>
            </Form>
        </Card>
    );
};


const EditModal = ({ show, handleClose, comic, handleUpdate }) => {
    const [title, setTitle] = useState(comic?.title || '');
    const [price, setPrice] = useState(comic?.price || 0);
    const [stock, setStock] = useState(comic?.stock || 0);
    const [text, setText] = useState(comic?.description || '');

    useEffect(() => {
        if (comic) {
            setTitle(comic.title);
            setPrice(comic.price);
            setStock(comic.stock);
            setText(comic.description || '');
        }
    }, [comic]);

    const handleSubmit = (e) => {
        e.preventDefault();
        handleUpdate({
            id: comic.id,
            title,
            price: parseFloat(price),
            stock: parseInt(stock),
            text,
        });
    };

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Edit Komik: {comic?.title}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Form.Group className="mb-3">
                        <Form.Label>Judul</Form.Label>
                        <Form.Control type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Harga</Form.Label>
                        <Form.Control type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Stok</Form.Label>
                        <Form.Control type="number" value={stock} onChange={(e) => setStock(e.target.value)} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Deskripsi</Form.Label>
                        <Form.Control as="textarea" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Batal
                    </Button>
                    <Button variant="primary" type="submit">
                        Simpan Perubahan
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};


function WorkSection() {
    const [comics, setComics] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentComic, setCurrentComic] = useState(null); 
    
    useEffect(() => {
        const loadComics = async () => {
            try {
                const response = await fetch('/api/comics', { cache: 'no-store' }); 
                if (response.ok) {
                    const data = await response.json();
                    setComics(data);
                }
            } catch (error) {
                console.error("Gagal memuat komik dari DB:", error);
            }
        };
        loadComics();
    }, []); 

    const handleAddComic = async (newComic) => {
        try {
            const response = await fetch('/api/comics', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newComic),
            });

            if (response.ok) {
                const createdComic = await response.json();
                setComics([createdComic, ...comics]); 
                alert('Komik berhasil ditambahkan ke database!');
            } else {
                alert('Gagal menambahkan komik. Cek server log.');
            }
        } catch (error) {
            console.error('Error saving to DB:', error);
            alert('Terjadi kesalahan koneksi.');
        }
    };

    const handleDeleteComic = async (id, title) => {
        if (!window.confirm(`Apakah Anda yakin ingin menutup penjualan "${title}"?`)) return;
        
        try {
            const response = await fetch(`/api/comics/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                setComics(comics.filter(c => c.id !== id));
                alert(`Penjualan "${title}" telah ditutup.`);
            } else {
                alert('Gagal menghapus komik.');
            }
        } catch (error) {
            console.error('Error deleting from DB:', error);
            alert('Terjadi kesalahan koneksi.');
        }
    };
    
    const handleEdit = (comic) => {
        setCurrentComic(comic);
        setIsEditing(true);
    };

    const handleUpdate = async (updatedData) => {
        try {
            const response = await fetch(`/api/comics/${updatedData.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData),
            });

            if (response.ok) {
                const updatedComic = await response.json();
                setComics(comics.map(c => c.id === updatedComic.id ? updatedComic : c));
                setCurrentComic(null);
                setIsEditing(false);
                alert('Komik berhasil diperbarui di database.');
            } else {
                alert('Gagal memperbarui komik.');
            }
        } catch (error) {
            console.error('Error updating DB:', error);
        }
    };


    return (
        <Container id="comic-list" className='py-5'>
            <ComicForm onAddComic={handleAddComic} />

            {currentComic && (
                <EditModal 
                    show={isEditing} 
                    handleClose={() => setIsEditing(false)} 
                    comic={currentComic} 
                    handleUpdate={handleUpdate}
                />
            )}

            <Row className='mb-5'>
                <Col md={12} className="text-center">
                    <h2>Daftar Komik Dijual ({comics.length} Item)</h2>
                    <p className="text-muted">Data dimuat dari Database (Prisma/SQLite).</p>
                </Col>
            </Row>
            
            <Row>
                {comics.length > 0 ? (
                    comics.map((comic) => (
                        <Col key={comic.id} md={4} className="mb-4">
                            <Card style={{ height: '100%' }}>
                                <Card.Img variant="top" src={comic.imagePath || comic.image} onError={(e) => {
                                    e.target.onerror = null; 
                                    e.target.src = "/images/default-comic.jpg"; 
                                }} style={{ maxHeight: '300px', objectFit: 'cover' }}/>
                                <Card.Body>
                                    <Card.Title>{comic.title}</Card.Title>
                                    <Card.Subtitle className="mb-2 text-muted">
                                        Stok: **{comic.stock}** | Harga: **IDR {comic.price.toLocaleString('id-ID')}**
                                    </Card.Subtitle>
                                    <Card.Text>{comic.description || comic.text}</Card.Text>
                                    <div className='d-flex gap-2'>
                                        <Button variant="warning" 
                                                className="flex-grow-1"
                                                onClick={() => handleEdit(comic)}>
                                            Edit
                                        </Button>
                                        <Button variant="danger" 
                                                className="flex-grow-1"
                                                onClick={(e) => handleDeleteComic(comic.id, comic.title)}>
                                            Tutup Penjualan
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <Col md={12} className="text-center">
                        <p className="lead text-muted">Belum ada komik di daftar jual Anda. Silakan tambahkan di atas!</p>
                    </Col>
                )}
            </Row>
        </Container>
    );
}

export default WorkSection;