import React from 'react';

function BookCard({ book }) {
  const coverImage = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : 'https://via.placeholder.com/128x195.png?text=No+Cover';

  return (
    <div className="book-card">
      <img src={coverImage} alt={book.title} />
      <div className="book-details">
        <h3>{book.title}</h3>
        <p><strong>Author:</strong> {book.author_name?.join(', ')}</p>
        <p><strong>First Published:</strong> {book.first_publish_year}</p>
      </div>
    </div>
  );
}

export default BookCard;
