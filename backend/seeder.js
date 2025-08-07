const mongoose = require('mongoose');
const Product = require('./models/product.model');
const connectDB = require('./config/db');

const products = [
    {
        name: 'Đồng tiền',
        price: 380000,
        image: '/images/bo-hoa-dong-tien-do-uoc-vong.jpg.webp'
    },
    {
        name: 'Hướng dương',
        price: 400000,
        image: '/images/bo-hoa--huong-duong-toa-nang.jpg.webp'
    },
    {
        name: 'Hồng vàng',
        price: 450000,
        image: '/images/bo-hoa-hong-vang-12-bong.jpg.webp'
    },
    {
        name: 'Thạch thảo tím',
        price: 470000,
        image: '/images/bo-thach-thao-tim-hen-uoc.jpg.webp'
    },
    {
        name: 'Thạch thảo trắng',
        price: 460000,
        image: '/images/bo-hoa-thach-thao-trang-thanh-tu.jpg.webp'
    },
    {
        name: 'Tú cầu xanh',
        price: 390000,
        image: '/images/bo-hoa-nang-moi-tu-cau-xanh.jpg.webp'
    },
    {
        name: 'Lavender',
        price: 500000,
        image: '/images/NEWBOUQUET_082.jpg.webp'
    },
    {
        name: 'Hoa hồng',
        price: 480000,
        image: '/images/bo-hoa-hong-sweetie.jpg.webp'
    }
];

const importData = async () => {
    try {
        await connectDB();
        await Product.deleteMany(); // Xóa dữ liệu cũ
        await Product.insertMany(products);
        console.log('Data imported successfully');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
