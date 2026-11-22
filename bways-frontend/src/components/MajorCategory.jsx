import React from "react";
import styled from "styled-components";
import { tablet } from "../Responsive";
import categories from "../assets/categories.png";

const Wrapper = styled.div`
  margin: 0;
  padding: 0;

  .category {
    display: grid;
    grid-template-columns: 90%;
    justify-content: center;
    align-content: center;
    gap: 30px;
    padding: 1rem;
    background: black;
    color: white;
    height: 50vh;
    ${tablet({ gridTemplateColumns: "45% 45%" })};
  }
  .img-container {
    width: 100%;
    height: 100%;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  h2 {
    font-weight: 700;
    font-size: 35px;
    margin-bottom: 20px;
  }
`;

function MajorCategory() {
  return (
    <Wrapper>
      <div className="category">
        <div className="">
          <h2>More Products, More Possibilities.</h2>
          <p>
            Find everything you need to customise, enhance, and upgrade your
            life at great prices
          </p>
        </div>
        <div className="img-container">
          <img src={categories} alt="categories" />
        </div>
      </div>
    </Wrapper>
  );
}

export default MajorCategory;
