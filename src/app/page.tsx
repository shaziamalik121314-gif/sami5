import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Ladies Dress",
    price: 5000,
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03",
  },
  {
    id: 2,
    name: "Ladies Shoes",
    price: 3500,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
  },
  {
    id: 3,
    name: "Hand Bag",
    price: 2500,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 7000,
    image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f",
  },
  {
    id: 5,
    name: "Makeup Kit",
    price: 4000,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
  },
  {
    id: 6,
    name: "Perfume",
    price: 3000,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f",
  },
];

export default function App() {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-black text-white p-4 flex justify-between">
        <h1 className="text-2xl font-bold">My Ecommerce Store</h1>
        <p>Cart Items: {cart.length}</p>
      </nav>

      {/* Hero Section */}
      <section className="bg-pink-200 p-10 text-center">
        <h2 className="text-4xl font-bold mb-4">Welcome to Our Store</h2>
        <p className="text-lg">
          Yahan aap ko latest fashion, shoes, bags aur accessories milain gi.
        </p>
      </section>

      {/* Products Section */}
      <section className="p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">Our Products</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white p-4 rounded-lg shadow-lg">
              <img
                src={`${product.image}?auto=format&fit=crop&w=400&q=60`}
                alt={product.name}
                className="h-60 w-full object-cover rounded"
              />
              <h3 className="text-xl font-semibold mt-4">{product.name}</h3>
              <p className="text-gray-600">Rs {product.price}</p>
              <button
                onClick={() => addToCart(product)}
                className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Section */}
      <section className="p-10 bg-white">
        <h2 className="text-3xl font-bold mb-6 text-center">Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="text-center">Cart is empty</p>
        ) : (
          <div className="max-w-xl mx-auto">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex justify-between border-b py-2"
              >
                <p>{item.name}</p>
                <p>Rs {item.price}</p>
              </div>
            ))}
            <h3 className="text-xl font-bold mt-4">
              Total: Rs {totalPrice}
            </h3>
          </div>
        )}
      </section>

      {/* About Section */}
      <section className="p-10 bg-gray-200 text-center">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p className="max-w-3xl mx-auto">
          Hum ek professional ecommerce store hain jo ladies fashion,
          accessories aur modern lifestyle products provide karta hai.
          Hamara mission high quality products ko affordable prices par
          customers tak pohanchana hai.
        </p>
      </section>

      {/* Contact Section */}
      <section className="p-10 bg-white">
        <h2 className="text-3xl font-bold mb-6 text-center">Contact Us</h2>

        <form className="max-w-lg mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 border rounded"
          />
          <button
            type="submit"
            className="bg-black text-white px-6 py-3 rounded w-full"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Admin Section */}
      <section className="p-10 bg-gray-900 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Admin Panel</h2>
        <p>
          Yahan admin products manage kar sakta hai, prices update kar sakta
          hai aur orders check kar sakta hai.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center p-4">
        © 2026 My Ecommerce Store | All Rights Reserved
      </footer>

    </div>
  );
}