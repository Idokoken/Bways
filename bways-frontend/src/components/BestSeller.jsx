import React, { useContext, useEffect, useState } from "react";
import Products from "./Products";
import { ShopContext } from "./../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";
import styled from "styled-components";
import { tablet } from "../Responsive";

const Wrapper = styled.div`
  margin: 0;
  padding: 0;

  .row {
    display: grid;
    grid-template-columns: 45% 45%;
    justify-content: center;
    gap: 30px;
    padding: 1rem;
    margin: 30px;
    ${tablet({ gridTemplateColumns: "23% 23% 23% 23%" })}
  }
`;

function BestSeller() {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    const bestProduct = products.filter((item) => item.bestSeller);
    console.log(bestProduct);
    setBestSeller(bestProduct.slice(0, 5));
  }, [products]);

  return (
    <Wrapper>
      <div className="my-10">
        <div className="text-center text-3xl py-8">
          <Title text1={"BEST"} text2={"SELLERS"} />
          <p className="w-2/3 m-auto text-sm sm:text-sm md:text-base text-gray-600">
            Discover the products everyone loves! Explore our most popular
            picks, trusted by customers and worth adding to your collection
          </p>
        </div>

        <div className="row">
          {bestSeller.map((item, i) => (
            <ProductItem
              key={i}
              id={item._id}
              name={item.name}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </Wrapper>
  );
}

export default BestSeller;
