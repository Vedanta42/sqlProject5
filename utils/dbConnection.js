const {Sequelize} = require("sequelize");

const sequelize = new Sequelize("testdb", "root", "12345678", {
    host : "localhost",
    dialect: "mysql",
});

(async()=>{try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully");
} catch (error) {
    console.log(error);
}})();


module.exports = sequelize;


// const mysql = require ("mysql2");

// const connection = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "12345678",
//     database: "testdb"
// });

// connection.connect((err) => {
//     if (err) {
//         console.log(err);
//         return;
//     }
//     console.log("Connection has been created");

//     const creationQuery = `create table IF NOT EXISTS Students(
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         name VARCHAR(255),
//         email VARCHAR(255)
//         );`

//     connection.execute(creationQuery, (err)=>{
//         if (err) {
//             console.log(err);
//             connection.end();
//             return;
//         }
//         console.log("Table is created");
//     });
// })

// module.exports = connection;