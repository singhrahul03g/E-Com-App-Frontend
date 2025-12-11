import React from 'react';
import ProductCard from './ProductCard';
import { products } from '../../utils/products';
import Header from '../Header/Header';
 // Optional: for styling
import { useNavigate } from 'react-router-dom';
import "./ProductList.css"

function ProductList() {

    const navigate = useNavigate()

    const handleClick = (pro)=>{

        navigate('/cart',{
          state:{product:pro}
        })
    }

  return (
    <div className="product-list-container">
        <Header/>
      <h1>Our Products</h1>
      <div className="product-list">
       
        {products.map((product) => (
          // The key prop is required for list items in React

          <ProductCard key={product.id} product={product} click = {()=>handleClick(product)}/>
        ))}
      </div>
    </div>
  );
}

export default ProductList;

