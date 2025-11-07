import React, {useState} from 'react';

export default function CheckoutModal({items, onClose}){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [receipt, setReceipt] = useState(null);

  function submit(){
    const cartItems = items.map(it=>({ productId: it.product._id, qty: it.qty }));
    fetch('http://localhost:4000/api/checkout', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ cartItems, name, email })
    }).then(r=>r.json())
      .then(d=>{ setReceipt(d.receipt); })
      .catch(()=> alert('checkout failed'));
  }

  if (receipt) {
    return (
      <div className="card">
        <h3>Receipt</h3>
        <div>Total: ₹ {receipt.total}</div>
        <div>When: {new Date(receipt.timestamp).toLocaleString()}</div>
        <div>Name: {receipt.name}</div>
        <div>Email: {receipt.email}</div>
        <div style={{marginTop:8}}>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Checkout</h3>
      <div>
        <label>Name</label><br/>
        <input value={name} onChange={e=>setName(e.target.value)} />
      </div>
      <div>
        <label>Email</label><br/>
        <input value={email} onChange={e=>setEmail(e.target.value)} />
      </div>
      <div style={{marginTop:8}}>
        <button onClick={submit}>Submit</button>
        <button style={{marginLeft:8}} onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}
