import "./Header.scss";
import { BsCart3 } from "react-icons/bs";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="main-header">
      <div className="header-content">
        <div className="left">
          <Link className="nav-text no-underline" to={`/`}>
            Home
          </Link>{" "}
          <Link className="nav-text no-underline" to={`/about`}>
            About
          </Link>{" "}
          <Link className="nav-text no-underline" to={`/category`}>
            Categories
          </Link>
        </div>
        <div className="center">Aryavarta Store</div>

        <div className="right">
          <Link to={`/cart`}>
            <span className="cart-icon">
              <BsCart3 />
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
