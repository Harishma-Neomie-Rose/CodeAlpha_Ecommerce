const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const products = [
  {
  name: "Apple Watch Series 9",
  description: "Smartwatch with health tracking and fitness features",
  price: 45999,
  image: "/uploads/watch_img.jpg",
  countInStock: 25
},
  {
    name: "Samsung Galaxy S23",
    description: "High performance Android flagship",
    price: 74999,
    image: "/uploads/samsung_img.jpg",
    countInStock: 15
  },
  {
    name: "Sony Headphones",
    description: "Noise cancelling over-ear headphones",
    price: 19999,
    image: "/uploads/sony_img.jpg",
    countInStock: 20
  },
    {
  name: "MacBook Air M2",
  description: "Lightweight laptop powered by Apple M2 chip",
  price: 124999,
  image: "/uploads/mac_img.jpg",
  countInStock: 8
},
{
  name: "Dell XPS 13",
  description: "Compact ultrabook with Intel 13th Gen processor",
  price: 109999,
  image: "/uploads/dell_img.jpg",
  countInStock: 12
},
{
    name: "iPhone 15",
    description: "Latest Apple smartphone with A16 chip",
    price: 79999,
    image: "/uploads/iphone_img.jpg",
    countInStock: 10
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    await Product.deleteMany(); // Clear old products
    await Product.insertMany(products);

    console.log("Sample products inserted");
    process.exit();
  })
  .catch(err => console.log(err));
