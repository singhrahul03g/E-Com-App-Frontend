import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../components/Home/Home.jsx";
import Category from "../components/Category/Category.jsx";
import SingleProduct from "../components/SingleProduct/SingleProduct.jsx";
// import TemporaryDrawer from "../components/Cart/MUICart.jsx";
import About from "../components/About/About.jsx";
import Product from "../components/Products/Product/Product.jsx";
import Cart from "../components/Cart/Cart.jsx";
import ProductList from "../components/Category/ProductList.jsx";
import Success from "../components/success.jsx";
import Cancel from "../components/cancel.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/success",
    element: <Success />,
  },
  {
    path: "/cancel",
    element: <Cancel/>,
  },
  {
    path: "/category/:id",
    element: <Category />,
  },
  {
    path: "/product/:id",
    element: <SingleProduct />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/category",
    element: <ProductList />,
  },
  {
    path: "/product",
    element: <Product />,
  },

  {
    path: "/cart",
    element: <Cart />,
  },


]);
