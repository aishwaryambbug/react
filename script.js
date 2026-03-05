import React from "react";
import ReactDOM from "react-dom/client";
import { useState } from "react";

function Header() {
  return (
    <div className="heading">
      <img
        src="https://cdn.worldvectorlogo.com/logos/myntra-2.svg"
        height="80px"
        width="80px"
        alt="logo"
      />

      <div className="options">
        <button>Men</button>
        <button>Women</button>
        <button>Kids</button>
        <button>Home & Living</button>
        <button>Beauty</button>
        <button>Studio</button>
      </div>

      <input
        type="text"
        className="search"
        placeholder="Search for products"
      />

      <div className="profile">
        <button>Profile</button>
        <button>Wishlist</button>
        <button>Bag</button>
      </div>
    </div>
  );
}

function Card({ cloth, offer, price }) {
  return (
    <div className="card">
      <img
        src="https://m.media-amazon.com/images/I/61w48uq08DL._SX679_.jpg"
        alt={cloth}
      />
      <h2>{cloth}</h2>
      <h3>{offer}</h3>
      <h4>Price: ₹{price}</h4>
      <button>Shop Now</button>
    </div>
  );
}

function Body() {
  const items = [
    { cloth: "T-shirt", offer: "20-80%off", price: 100 },
    { cloth: "Shirt", offer: "20-80%off", price: 200 },
    { cloth: "Jeans", offer: "20-80%off", price: 3000 },
    { cloth: "Hoodie", offer: "10-50%off", price: 1500 },
    { cloth: "Jacket", offer: "30-70%off", price: 4500 },
    { cloth: "Shorts", offer: "40-60%off", price: 600 },
    { cloth: "Trousers", offer: "15-40%off", price: 1200 },
    { cloth: "Sweater", offer: "20-50%off", price: 1800 },
    { cloth: "Socks Pack", offer: "Buy 1 Get 1", price: 250 },
    { cloth: "Cap", offer: "Flat 20%off", price: 400 },
    { cloth: "Belt", offer: "10%off", price: 800 },
    { cloth: "Kurta", offer: "50-80%off", price: 1100 }
  ];

  const [arr, setArr] = useState(items);

  const sortbyprice = () => {
    const sorted = [...arr].sort((a, b) => a.price - b.price);
    setArr(sorted);
  };

  const sortabove500 = () => {
    const filtered = items.filter((item) => item.price > 500);
    setArr(filtered);
  };

  return (
    <>
      <div className="button-container">
        <button onClick={sortbyprice}>Sort by Price</button>
        <button onClick={sortabove500}>Sort Above ₹500</button>
      </div>

      <div className="card-container">
        {arr.map((val, index) => (
          <Card
            key={index}
            cloth={val.cloth}
            offer={val.offer}
            price={val.price}
          />
        ))}
      </div>
    </>
  );
}

function Footer() {
  return <h1></h1>;
}

function App() {
  return (
    <>
      <Header />
      <Body />
      <Footer />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);