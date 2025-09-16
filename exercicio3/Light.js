const express = require('express');
const app = express();
const PORT = 8081; // porta 8081 

app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const { num1, num2, num3 } = req.body;

        if (isNaN(num1) || isNaN(num2) || isNaN(num3)) { // isNaN PARA OS VALORES SEREM NUMEROS
            return res.status(400).json({ error: "todos os valores devem ser numeros." });
        }

        
        const numeros = [Number(num1), Number(num2), Number(num3)];
        const soma = numeros.reduce((acumulador, valor) => acumulador + valor, 0); //coloca os numeros em arrays

        res.status(200).json({ resultado: soma }); // mensagem de sucesso

    } catch (error) {
        console.error("ERRO:", error);
        res.status(500).json({ ErrorMessage: error.message });// mensagem de erro 
    }
});

app.listen(PORT, () => {
    console.log(` Servidor rodando em http://localhost:${PORT}`); // local de rodagem de servidor 
});
