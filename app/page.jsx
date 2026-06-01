import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 59.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV4XzAUqX3jO3axCUVlxuoDVebjs4su5VJng&s",
    description: "Premium sound quality with noise cancellation.",
    inStock: true,
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 89.99,
    image: "https://keychron.ph/cdn/shop/products/Keychron-K6-compact-65-percent-wireless-mechanical-keyboard-for-Mac-Windows-iOS-keychron-switch-blue-with-type-C-non-backlight.jpg?v=1655462853&width=1214",
    description: "Tactile switches with RGB backlighting.",
    inStock: true,
  },
  {
    id: 3,
    name: "USB-C Hub",
    price: 34.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW5NlWSJUQqngt_itExjEv6MiNz9hFZg9J5g&s",
    description: "7-in-1 hub with HDMI, USB 3.0, and SD card reader.",
    inStock: false,
  },
  {
    id: 4,
    name: "Webcam HD",
    price: 45.0,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzz-w0XqdYCax2AlUCi0fxS-cMlpudkhA5tg&s",
    description: "1080p resolution with built-in microphone.",
    inStock: true,
  },
  {
    id: 5,
    name: "Laptop Stand",
    price: 29.99,
    image: "https://iwoodstore.com/cdn/shop/files/wooden-laptop-stand-holder-iwoodstore-535376.jpg?v=1763059547",
    description: "Adjustable aluminum stand for better ergonomics.",
    inStock: false,
  },
  {
    id: 6,
    name: "Portable Charger",
    price: 24.99,
    image: "https://zyrontech.com.au/cdn/shop/files/powaflex-20000mah-power-bank-941913.jpg?v=1726767719",
    description: "10000mAh battery pack with fast charging support.",
    inStock: true,
  },
];

export default function Home() {
  return (
    <main>
      <Header />

      <section className="products-section">
        <h2>Our Products</h2>

        <div className="product-grid">
          {products.map(({ id, ...productProps }) => (
            <ProductCard key={id} {...productProps} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
