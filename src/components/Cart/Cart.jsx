import "./Cart.scss";
import "./cart.css";
import { IoMdClose } from "react-icons/io";
import { BsCartX } from "react-icons/bs";
import Header from "../Header/Header";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import axios from 'axios';


const Cart = () => {


  const [count, setCount] = useState(1);

  const location = useLocation();

  const product = location.state?.product;

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const MakeAPurchase = async ()=>{

try{

  const response = await axios.post("http://localhost:6060/create-checkout-session",{
    product
  })
  window.location.href= response.data.url


}catch(error){
console.error(error);
}
  
  }

  return (
    <div>
      <Header />
      <div className="cart-panel">
        <div className="opac-layer"></div>
        <div className="cart-content">
          <div className="cart-header">
            <h1 className="heading"> Shopping Cart</h1>

            { count ? (
              <div className="proDetails">
                <img src={product?.url} alt="product" />
                <h2>{product?.name}</h2>
                <p>Price: ${Number(product?.price) * count}</p>
                <p>Item count : {count}</p>
                <button className="increBtn" onClick={increment}>+</button>
                <button className="decreBtn" onClick={decrement}>-</button>
                <br></br><br></br>
                
                <button className="makePurBtn" onClick={MakeAPurchase}>Make Purchase</button>

              </div>
            ) : (
              <div>
                <span className="close-btn">
                  <IoMdClose />
                  {/* <span className="text">Close</span> */}
                </span>
                <div className="empty-cart">
                  <BsCartX />
                  <span>No Products in the cart</span>
                  <Link to="/category" className="return-cta">
                    RETURN TO SHOP
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
