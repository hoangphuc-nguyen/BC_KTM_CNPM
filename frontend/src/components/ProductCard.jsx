import React from 'react';
import PropTypes from 'prop-types';

const ProductCard = ({ product }) => {
  return (
    <div className="product">
      <img src={product.image} alt={product.name} />
      <p>{product.name}: {product.price.toLocaleString()}VNĐ</p>
      <button onClick={() => console.log(`Đặt hàng ${product.name}`)}>Đặt Hàng</button>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProductCard;
