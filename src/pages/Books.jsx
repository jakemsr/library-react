import React, { useState } from "react";
import Book from "../components/ui/Book";

const Books = ({ books: initialBooks }) => {
  const [books, setBooks] = useState(initialBooks);

  function handleChange(e) {
    if (e.target.value === "LOW_TO_HIGH") {
      setBooks([...books].sort((a, b) => (a.salePrice || a.originalPrice) - (b.sale_price || b.originalPrice)));
    } else if (e.target.value === "HIGH_TO_LOW") {
      setBooks([...books].sort((a, b) => (b.salePrice || b.originalPrice) - (a.sale_price || a.originalPrice)));
    } else if (e.target.value === "RATING") {
      setBooks([...books].sort((a, b) => b.rating - a.rating));
    }
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <section>
          <div className="books__container">
            <div className="row">
              <div className="books__header">
                <h2 className="books__title books__title--header">All Books</h2>
                <select id="filter" defaultValue="DEFAULT" onChange={(e) => handleChange(e)}>
                  <option value="DEFAULT" disabled>Sort</option>
                  <option value="LOW_TO_HIGH">Price, low to high</option>
                  <option value="HIGH_TO_LOW">Price, high to low</option>
                  <option value="RATING">Rating</option>
                </select>
              </div>
              <div className="books">
                {books.map((book) => (
                  <Book key={book.id} book={book} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Books;
