import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import initialBooks from './Utils/books'; 
import Header from "./components/shared/Header";
import Footer from "./components/shared/Footer";
import Home from "./pages/Home";
import BookPage from "./pages/Book";
import Team from "./components/shared/Team";
import Contact from "./components/shared/Contact";
import './App.css'

function App() {
  const [books, setBooks] = useState(initialBooks);

  const addBook = (bookData) => {
    const newBook = {
      id: books.length + 1,
      ...bookData,
    };
    setBooks([...books, newBook]);
    alert("Buku baru berhasil ditambahkan!");
  };

  return (
    <BrowserRouter>
      <Header />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Home books={books} />} />
          <Route path="/book" element={<BookPage books={books} onAddBook={addBook} />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;