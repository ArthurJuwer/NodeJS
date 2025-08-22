const express = require("express");
const cors = require("cors");
const connection = require("./db_settings")


const app = express();

app.use(cors())
app.use(express.json())





app.post("/usuario/cadastrar", (req, res) => {

    let params = Array(
        req.body.name,
        req.body.email,
        req.body.password,
        req.body.cpf_number
    )

    let query = "INSERT INTO users(name, email, password, cpf_number) VALUES (?,?,?,?)"

    connection.query(query, params, (err, results) => {
        if(results){
            res
            .status(201)
            .json({
                success: true,
                message: "Sucesso",
                data: res
            })
        }
        else {
            res
            .status(400)
            .json({
                success: false,
                message: "Sem sucesso",
                data: err
            })
        }
    })
})

app.get("/usuarios/listar", (req, res)=>{
    const query = "SELECT * FROM users"

    connection.query(query, (err, results) => {
        if(results) {
            res
            .status(200)
            .json({
                success: true,
                message: "sucesso",
                data: results
            })
        } else {
            res
            .status(400)
            .json({
                success: false,
                message: "Sem sucesso",
                data: err
            })
        }
    })
})

app.put("/usuarios/editar/:id", (request, response) => {
    let params = Array(
        request.body.name,
        request.params.id
    )

    let query = "UPDATE users SET name = ? WHERE id = ?"

    connection.query(query, params, (err, results) => {
        if(results){
        response
            .status(200)
            .json({
                success: true,
                message: "Sucesso",
                data: results
            })
        } else {
            response
            .status(400)
            .json({
                success: true,
                message: "Sucesso",
                data: err
            })
        }
        
    })
})

app.delete("/usuarios/deletar/:id", (req,res) => {
    let params = Array(
        req.params.id
    )

    let query = "DELETE FROM users WHERE id = ?"

    connection.query(query, params, (err, results) => {
        if(results){
            res
            .status(200)
            .json({
                success: true,
                message: "Sucesso",
                data: results
            })
        }
        else {
            res
            .status(400)
            .json({
                success: false,
                message: "Sem sucesso",
                data: err
            })
        }
    })
})



const port = 3000;

app.listen(port, () => console.log(`funcionando na porta ${port}`))

