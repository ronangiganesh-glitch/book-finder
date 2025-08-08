import React from 'react';
import BookCard from './BookCard';

function BookList({ books }) {
  return (
    <div className="book-list">
      {books.length === 0 ? (
        <p>No books found. Try a different search.</p>
      ) : (
        books.map((book, index) => <BookCard key={index} book={book} />)
      )}
    </div>
  );
}

export default BookList;
