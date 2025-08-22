const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root", // ou root
    database: "node_api_teste"
})

connection.connect((err) => {
    if(err){
        throw err
    } else {
        console.log("mysql connection")
    }
})



module.exports = connection