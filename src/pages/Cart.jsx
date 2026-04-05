import React from 'react';
import { Link } from 'react-router-dom';
import EmptyCart from '../assets/empty_cart.svg';

const Cart = ({ cart, changeQty }) => {
  const taxRate = 0.08;
  const [subTotal, setSubtotal] = React.useState(0);

  React.useEffect(() => {
    const total = cart.reduce((sum, book) => sum + ((book.salePrice || book.originalPrice) * book.qty), 0);
    setSubtotal(total);
  }, [cart]);

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <h2 className="cart__title">Cart</h2>
            </div>
            <div className="cart">
              <div className="cart__header">
                <span className='cart__book'>Book</span>
                <span className='cart__quantity'>Quantity</span>
                <span className='cart__total'>Price</span>
              </div>
              <div className="cart__body">
                {cart.map((book) => (
                  <div className="cart__item" key={book.id}>
                    <div className="cart__book">
                      <img src={`${book.url}`} alt={book.title} className='cart__book--img' />
                      <div className="cart__book--info">
                        <span className='cart__book--title'>
                          {book.title}
                        </span>
                        <span className='cart__book--price'>
                          ${(book.salePrice || book.originalPrice).toFixed(2)}
                        </span>
                        <button className='cart__book--remove' onClick={() => changeQty(book, 0)} >Remove</button>
                      </div>
                    </div>
                    <div className="cart__quantity">
                      <input type="number" min="1" max="99"
                        value={book.qty} className='cart__input'
                        onChange={(e) => changeQty(book, parseInt(e.target.value))} />
                    </div>
                    <div className="cart__total">
                      ${((book.salePrice || book.originalPrice) * book.qty).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              { cart.length === 0 &&
              <div className="cart__empty">
                <img src={EmptyCart} alt="Empty Cart" className='cart__empty--img' />
                <h2>Your cart is empty</h2>
                <Link to="/books" className='btn'>
                  Browse Books
                </Link>
              </div>
              } 
            </div>
            { cart.length > 0 &&
            <div className="total">
              <div className="total__item total__subtotal">
                <span>Subtotal</span>
                <span>${subTotal.toFixed(2)}</span>
              </div>
              <div className="total__item total__tax">
                <span>Tax</span>
                <span>${(subTotal * taxRate).toFixed(2)}</span>
              </div>
              <div className="total__item total__price">
                <span>Total</span>
                <span>${(subTotal * (1 + taxRate)).toFixed(2)}</span>
              </div>
              <button className='btn total__checkout no-cursor'>
                Proceed to Checkout
              </button>
            </div>
            }
          </div>
        </div>
      </main>
    </div>
  );
}

export default Cart; 
