const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mock_ecom';
mongoose.connect(MONGODB_URI).then(async ()=>{
  console.log('connected, seeding...');
  await Product.deleteMany({});
  const items = [
    { name: 'Rock-on Tshirt', price: 199, description: 'Comfort tee' },
    { name: 'work hard Hoodie', price: 799, description: 'Warm hoodie' },
    { name: 'Nike Sneakers', price: 2499, description: 'Casual sneakers' },
    { name: 'No-cap Cap', price: 249, description: 'Stylish cap' },
    { name: 'pokemon Mug', price: 149, description: 'Coffee mug' }
  ];
  await Product.insertMany(items);
  console.log('seeded');
  process.exit(0);
}).catch(err=>{ console.error(err); process.exit(1); });
