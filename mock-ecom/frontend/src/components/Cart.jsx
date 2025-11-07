import React, {useEffect, useState} from 'react';
import CheckoutModal from './CheckoutModal';

export default function Cart(){
  const [cart, setCart] = useState({items:[], total:0});
  const [loading, setLoading] = useState(true);
  const [showCheckout, setShowCheckout] = useState(false);

  function load(){
    setLoading(true);
    fetch('http://localhost:4000/api/cart')
      .then(r=>r.json())
      .then(d=>{ setCart(d); setLoading(false); })
      .catch(()=> setLoading(false));
  }

  useEffect(()=>{ load(); },[]);

  function remove(id){
    fetch('http://localhost:4000/api/cart/'+id, { method:'DELETE' })
      .then(()=> load());
  }

  return (
    <div className="cart-list">
      <h2>Your Cart</h2>
      {loading ? <p>Loading...</p> : (
        <>
          {cart.items.length===0 ? <p>No items yet.</p> : cart.items.map(it=>(
            <div className="cart-item" key={it._id}>
              <div>
                <div><strong>{it.product.name}</strong></div>
                <div>Qty: {it.qty}</div>
              </div>
              <div>
                <div>₹ {it.product.price * it.qty}</div>
                <div style={{marginTop:8}}>
                  <button onClick={()=>remove(it._id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
          <div style={{marginTop:16}}>
            <strong>Total: ₹ {cart.total}</strong>
            <div style={{marginTop:8}}>
              <button onClick={()=>setShowCheckout(true)} disabled={cart.items.length===0}>Checkout</button>
            </div>
          </div>
        </>
      )}
      {showCheckout && <CheckoutModal items={cart.items} onClose={()=>{ setShowCheckout(false); load(); }} />}
    </div>
  );
}
