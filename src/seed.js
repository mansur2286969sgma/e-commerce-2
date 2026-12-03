const mongoose = require('mongoose');
require('dotenv').config();

const Customer = require('./models/Customer');
const Employee = require('./models/Employee');
const Product = require('./models/Product');
const Order = require('./models/Order');

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce');

  await Promise.all([
    Customer.deleteMany({}),
    Employee.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({})
  ]);

  const customers = await Customer.insertMany([
    { name: 'Alikhan Kussainov', email: 'alikhan@example.com', phone: '+7 701 111 2233', address: 'Almaty, Dostyk Ave 45' },
    { name: 'Dana Sadykova', email: 'dana@example.com', phone: '+7 777 555 6677', address: 'Astana, Mangilik El 12' }
  ]);

  await Employee.insertMany([
    { name: 'Arman Zhumabayev', email: 'arman@store.kz', role: 'Admin', department: 'Management' },
    { name: 'Aigerim Tolepova', email: 'aigerim@store.kz', role: 'Manager', department: 'Sales' },
    { name: 'Nurlan Serikov', email: 'nurlan@store.kz', role: 'Cashier', department: 'Checkout' }
  ]);

  const products = await Product.insertMany([
    { name: 'MacBook Pro 14 M3', category: 'Laptops', price: 1999, stock: 15 },
    { name: 'Sony WH-1000XM5', category: 'Audio', price: 349, stock: 25 },
    { name: 'Logitech MX Master 3S', category: 'Accessories', price: 99, stock: 40 }
  ]);

  // Create 1 sample order
  const laptop = products[0];
  await Order.create({
    customer: customers[0]._id,
    items: [{ product: laptop._id, productName: laptop.name, quantity: 1, unitPrice: laptop.price, subtotal: laptop.price }],
    totalAmount: laptop.price,
    status: 'Processing'
  });
  laptop.stock -= 1;
  await laptop.save();

  console.log('Seeded: 2 customers, 3 employees, 3 products, 1 order');
  await mongoose.connection.close();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
