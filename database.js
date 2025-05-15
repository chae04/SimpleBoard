const mariadb = require('mariadb/callback');

const pool = mariadb.createPool({
    host: 'localhost',
    port: '3306',
    user: 'root',
    password: '1234',
    database: 'postBoard',
    connectionLimit: 10
})

module.exports = pool;