import React from "react";
import { BrowserRouter,Routes,Route} from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Footer from "./Components/Footer";
import ProductCard from "./Components/ProductCard";
import Product from "./Components/Product";
import About from "./Components/About";
import Feedback from "./Components/Feedback";



function App() {
  return (
    <div>
      <BrowserRouter>
       <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path='/productcard' element={<ProductCard/>}/>
        <Route path='/product' element={<Product/>}/>
        <Route path='/feedback' element={<Feedback/>}/>
      </Routes>
      </BrowserRouter>
      <Footer/>
    </div>
  );
}

export default App;