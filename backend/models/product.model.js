const { Pool } = require('pg');

const pool = new Pool({
    user: 'user',
    host: 'db',
    database: 'mydb',
    password: 'password',
    port: 5432,
});

const productModel = {
    getAllProducts: async () => {
        try {
            const result = await pool.query('SELECT * FROM products');
            return result.rows;
        } catch (error) {
            throw error;
        }
    },

    getProductById: async (id) => {
        try {
            const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
            return result.rows[0];
        } catch (error) {
            throw error;
        }
    }
};

module.exports = productModel;
