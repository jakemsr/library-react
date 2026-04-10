import React from "react";
import { Link } from "react-router-dom";
import Rating from "./Rating";
import Price from "./Price";

const Book = ({ book }) => {
  const [img, setImg] = React.useState();

  const loadedRef = React.useRef(false);

  React.useEffect(() => {
    const image = new Image();
    image.src = book.url;
    let timer = null;
    image.onload = () => {
      timer = setTimeout(() => {
        if (!loadedRef.current) {
          setImg(image);
          loadedRef.current = true;
        }
      }, 300);
    };
    // cleanup function to clear the timer if the component unmounts before the image loads
    return () => timer ? clearTimeout(timer) : null;
  }, [book.url]);

  return (
    <div className="book">
      {img ? 
        (
          <>
            <Link to={`/books/${book.id}`} className="book__img--link">
              <figure className="book__img--wrapper">
                <img
                  src={img.src}
                  alt=""
                  className="book__img"
                />
              </figure>
            </Link>
            <div className="book__title">
              <Link to={`/books/${book.id}`} className="book__title--link">
                {book.title}
              </Link>
            </div>
            <Rating rating={book.rating} />
            <Price originalPrice={book.originalPrice} salePrice={book.salePrice} />
          </>
        ) : (
          <>
            <div className="book__img--skeleton"></div>
            <div className="skeleton book__title--skeleton"></div>
            <div className="skeleton book__rating--skeleton"></div>
            <div className="skeleton book__price--skeleton"></div>
          </>
        )}
    </div>
  );
};

export default Book;
