import Highlighter from 'react-highlight-words';
import "./Home.scss";
import React from "react";
import Footer from "../Footer/Footer";
import NewsLetter from '../Footer/Newsletter/Newsletter'
import Header from "../Header/Header";
import Banner from "./Banner/Banner";

const Home =()=> {

  const textToHighlight = 'Lorem ipsum dolor, sit amet consectetur adipisicing autem suscipit adipisci at aspernatur! Optio ut';
  const searchWords = ['ipsum', 'sit', 'suscipit'];

    return (
      <div className='top-div'>
        <Header/>
        <Banner/>
        <NewsLetter />
        <Footer />
      </div>
    ); 
}

export default Home;
