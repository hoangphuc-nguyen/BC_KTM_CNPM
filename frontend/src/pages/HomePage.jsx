import React from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Footer from './components/Footer';

function HomePage() {
  return (
    <div className="homepage">
      <Header />
      <ProductList />
      <Footer />
    </div>
  );
}

export default HomePage;
