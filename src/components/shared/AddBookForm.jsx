import React, { useState } from 'react';

export default function AddBookForm({ onAddBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title || !author || !year || !description || !image) {
      alert("Semua field, termasuk URL Gambar, harus diisi!");
      return;
    }
    onAddBook({ title, author, year: parseInt(year), description, image });
    setTitle('');
    setAuthor('');
    setYear('');
    setDescription('');
    setImage('');
  };

  return (
    <div className="card p-4 mb-5">
      <h3 className="mb-3">Tambah Buku Baru</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input type="text" className="form-control" placeholder="Judul Buku" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="mb-3">
          <input type="text" className="form-control" placeholder="Penulis" value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>
        <div className="mb-3">
          <input type="number" className="form-control" placeholder="Tahun Terbit" value={year} onChange={(e) => setYear(e.target.value)} />
        </div>
        <div className="mb-3">
          <textarea className="form-control" placeholder="Deskripsi" value={description} onChange={(e) => setDescription(e.target.value)} rows="3"></textarea>
        </div>
        <div className="mb-3">
          <input type="text" className="form-control" placeholder="URL Gambar Sampul" value={image} onChange={(e) => setImage(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary">Tambahkan Buku</button>
      </form>
    </div>
  );
}