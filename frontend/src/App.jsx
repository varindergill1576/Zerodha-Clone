

import { BrowserRouter, Routes, Route } from "react-router-dom";
import AboutPage from './about/AboutPage'
import './App.css'
import HomePage from './home/HomePage'
import Navbar from './Navbar'
import PricingPage from './pricing/PricingPage'
import SupportPage from './support/SupportPage'
import ProductPage from './products/ProductsPage'
import NotFound from "./NotFound";
import Footer from "./Footer";
import Signup from "./signup/Signup";



function App() {
 

  return (
    <>
      
      <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/product" element={<ProductPage/>} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </BrowserRouter>
    </>
  )
}

export default App
