import React, { useState } from 'react';
import SearchBar from './SearchBar';
import BookList from './BookList';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async (query) => {
    const response = await fetch(`https://openlibrary.org/search.json?q=${query}`);
    const data = await response.json();
    setBooks(data.docs.slice(0, 10)); // show top 10 results
  };

  return (
    <div className="App">
      <h1>📖 Book Finder</h1>
      <SearchBar onSearch={fetchBooks} />
      <BookList books={books} />
    </div>
  );
}

export default App;
