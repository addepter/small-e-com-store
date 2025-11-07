import React, {useEffect, useState} from 'react';
import Products from './components/Products';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';

export default function App(){
  const [view, setView] = useState('products'); // products | cart
  return (
    <div className="app">
      <header className="header">
        <h1>Vibe Commerce — Mock Cart</h1>
        <div>
          <button onClick={()=>setView('products')}>Products</button>
          <button onClick={()=>setView('cart')}>Cart</button>
        </div>
      </header>
      <main>
        {view==='products' ? <Products /> : <Cart />}
        console.log("Current view:", view);

      </main>
      <footer className="footer">Built for screening — mock payments only</footer>
    </div>
  );
}
