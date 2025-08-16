import React from "react";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

function Card({ product }) {
  return (
    <div className="card">
      <Image image={product.image} name={product.name} />
      <Name name={product.name} />
      <hr />
      <Price price={product.price} />
      <hr />
      <Description description={product.description} />
    </div>
  );
}

export default Card;
