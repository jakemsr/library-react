import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from 'react-router-dom';
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import Rating from "../components/ui/Rating";
import Price from "../components/ui/Price";
import Book from "../components/ui/Book";

const IndividualBook = ({ books, addToCart, cart }) => {
  const { id } = useParams();
  const book = books.find((book) => book.id === Number(id));

  const bookInCart = cart.find((b) => b.id === book.id);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0})
  },[id]);

  return (
    <div id="books">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <Link to="/books" className="book__link">
                <FontAwesomeIcon icon="arrow-left" />
              </Link>
              <Link to="/books" className="book__link">
                <h2 className="book__selected--title--top">Books</h2>
              </Link>
            </div>
            <div className="book__selected">
              <figure className="book__selected--figure">
                <img src={`${book.url}`} alt="" className="book__selected--img" />
              </figure>
              <div className="book__selected--description">
                <h2 className="book__selected--title">
                  {book.title}
                </h2>
                <Rating rating={book.rating} />
                <div className="book__selected--price">
                  <Price originalPrice={book.originalPrice} salePrice={book.salePrice} />
                </div>
                <div className="book__summary">
                  <h3 className="book__summary--title">
                    Summary
                  </h3>
                  <p className="book__summary--para">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Donec suscipit auctor dui, at convallis nisl.
                    Sed a nunc ac nisi efficitur efficitur.
                    Donec eget ligula a enim efficitur commodo.
                    In hac habitasse platea dictumst.
                    Curabitur ut sem sed enim commodo efficitur.
                    Donec in felis eget odio efficitur varius.
                    Donec et ligula id metus efficitur tincidunt.
                    Proin ac nunc sed enim commodo efficitur.
                    Donec in felis eget odio efficitur varius.
                  </p>
                </div>
                {bookInCart ? (
                  <Link to="/cart" className="btn">
                    View Cart
                  </Link>
                ) : (
                  <button className="btn" onClick={() => addToCart(book)}>
                    Add to cart
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="books__container">
          <div className="row">
            <div className="books__selected--top">
              <h2 className="books__selected--title--top">
                Recommended Books
              </h2>
            </div>
            <div className="books">
              {
              books
                .filter((b) => b.rating === 5 && b.id !== book.id)
                .slice(0, 4)
                .map((k) => (
                  <Book key={k.id} book={k} />))
              }
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IndividualBook;
