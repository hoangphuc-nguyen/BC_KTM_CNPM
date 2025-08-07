CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price INTEGER NOT NULL,
    image VARCHAR(255) NOT NULL
);

INSERT INTO products (name, price, image) VALUES
    ('Đồng tiền', 380000, '/images/bo-hoa-dong-tien-do-uoc-vong.jpg.webp'),
    ('Hướng dương', 400000, '/images/bo-hoa--huong-duong-toa-nang.jpg.webp'),
    ('Hồng vàng', 450000, '/images/bo-hoa-hong-vang-12-bong.jpg.webp'),
    ('Thạch thảo tím', 470000, '/images/bo-thach-thao-tim-hen-uoc.jpg.webp'),
    ('Thạch thảo trắng', 460000, '/images/bo-hoa-thach-thao-trang-thanh-tu.jpg.webp'),
    ('Tú cầu xanh', 390000, '/images/bo-hoa-nang-moi-tu-cau-xanh.jpg.webp'),
    ('Lavender', 500000, '/images/NEWBOUQUET_082.jpg.webp'),
    ('Hoa hồng', 480000, '/images/bo-hoa-hong-sweetie.jpg.webp');
