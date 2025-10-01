import React from 'react';
import AddBookForm from '../components/shared/AddBookForm';

export default function BookPage({ books, onAddBook }) {
  return (
    <>
      <AddBookForm onAddBook={onAddBook} />

      <h1 className="mb-4 text-center">Semua Koleksi Buku</h1>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
        {books.map((book) => (
          <div className="col" key={book.id}>
            <div className="card shadow-sm h-100">
              <img src={book.image} className="card-img-top" alt={book.title} style={{ height: '350px', objectFit: 'cover' }} />
              <div className="card-body">
                <h5 className="card-title">{book.title} ({book.year})</h5>
                <p className="card-text">{book.description}</p>
                <small className="text-body-secondary">{book.author}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}