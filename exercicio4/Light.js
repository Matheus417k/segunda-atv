const express = require("express");
const { fstat } = require("fs");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json());
// Rota para criar soma
app.post("/soma", (req, res) => {
    try {
        
        const { numeros } = req.body; // Desestrutura o array 'numeros' enviado no corpo da requisição

        const numerosValidos = numeros.filter(
            (num) => typeof num === "number" && isNaN(numeros)
        );
        
        if (numeros == "") {
            return res.status(400).json({ erro: "Digite um numero!" });
        }
//ve se tem alguma coisa no campo
        
        let soma = 0;
        soma = numerosValidos.reduce((valorAcumlado, numeroAtual) => {
            return valorAcumlado + numeroAtual; // Acumula os valores // calculo
        });
        
        res.status(201).json({ soma });

    } catch (error) {
        console.error("Erro ao processar requisição", error);
        res.status(500).send("Erro interno no servidor"); // Caso ocorra algum erro inesperado
    }
});

app.listen(PORT, () => {
    console.log(`Servidor está rodando em http://localhost:${PORT}`);
});