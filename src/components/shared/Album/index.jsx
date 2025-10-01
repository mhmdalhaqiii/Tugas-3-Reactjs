import React from 'react';

export default function Album({ books }) { 
  return (
    <div className="album py-5 bg-body-tertiary">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-light">Koleksi Buku Kami</h1>
        </div>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
          {books.map((book) => (
            <div className="col" key={book.id}>
              <div className="card shadow-sm h-100">
                <img src={book.image} className="card-img-top" alt={book.title} style={{ height: '350px', objectFit: 'cover' }} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{book.title} ({book.year})</h5>
                  <p className="card-text flex-grow-1">{book.description}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="btn-group">
                      <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary">Buy</button>
                    </div>
                    <small className="text-body-secondary">{book.author}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}