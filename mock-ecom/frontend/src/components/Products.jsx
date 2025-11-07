import React, {useEffect, useState} from 'react';

export default function Products(){
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
    fetch('http://localhost:4000/api/products')
      .then(r=>r.json())
      .then(d=>{ setProducts(d); setLoading(false); })
      .catch(err=>{ console.error(err); setLoading(false); });
  },[]);

  function addToCart(p){
    fetch('http://localhost:4000/api/cart', {
      method:'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ productId: p._id, qty: 1 })
    }).then(()=> alert(p.name + ' added to cart'))
      .catch(()=> alert('failed to add'));
  }

  if (loading) return <p>Loading products...</p>;
  return (
    <div>
      <h2>Products</h2>
      <div className="grid">
        {products.map(p=>(
          <div className="card" key={p._id}>
            <div><strong>{p.name}</strong></div>
            <div>₹ {p.price}</div>
            <div style={{fontSize:'.9rem'}}>{p.description}</div>
            <button onClick={()=>addToCart(p)}>Add to cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
