import React from 'react';

const Header = () => {
  return (
    <>
      <div className="header">
        <nav>
          <a href="#">Giỏ hàng</a>
          <a href="#">Thanh toán</a>
        </nav>
      </div>
      <div className="product">
        <img src="/images/shop-hoa-tuoi-flowercorner-logo.png.webp" alt="Logo" />
      </div>
      <div className="search-bar">
        <input type="text" placeholder="Tìm kiếm..." />
      </div>
      <div className="categories">
        <a href="#">HOA SINH NHẬT</a>
        <a href="#">HOA KHAI TRƯƠNG</a>
        <span>HOA TƯƠI GIẢM 30%</span>
      </div>
      <div className="discount">Cảm ơn bạn đã lựa chọn chúng tôi</div>
    </>
  );
};

export default Header;
