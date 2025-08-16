import React from "react";
import Card from "./components/Card";
import products from "./products"; // ✅ import array
import "./App.css";

const firstName = "Oussama";

function App() {
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
          padding: "40px",
        }}
      >
        {products.map((product, index) => (
          <Card key={index} product={product} />
        ))}
      </div>

      {/* Moving ticker */}
      <div className="ticker-container">
        <div className="ticker-text">
          {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
        </div>
      </div>
    </div>
  );
}

export default App;
