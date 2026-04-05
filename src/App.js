import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Books from "./pages/Books";
import Cart from "./pages/Cart";
import IndividualBook from "./pages/IndividualBook";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { books } from "./data";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  
  const addToCart = (book) => {
    const inCart = cart.find((b) => b.id === book.id);
    if (inCart) {
      setCart(cart.map((b) => (b.id === book.id ? { ...b, qty: b.qty + 1 } : b)));
    } else {
      setCart([...cart, { ...book, qty: 1 }]);
    }
  }

  const changeQty = (book, qty) => {
    if (qty < 1) {
      setCart(cart.filter((b) => b.id !== book.id));
    } else {
      setCart(cart.map((b) => (b.id === book.id ? { ...b, qty } : b)));
    }
  }

  const cartTotalQty = cart.reduce((sum, book) => sum + book.qty, 0);


  return (
    <Router>
      <div className="App">
        <Nav cartTotalQty={cartTotalQty} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books books={books} />} />
          <Route path="/books/:id" element={<IndividualBook books={books} addToCart={addToCart} cart={cart} />} />
          <Route path="/cart" element={<Cart cart={cart} changeQty={changeQty} />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
