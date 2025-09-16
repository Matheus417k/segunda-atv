const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());


app.post('/alunos', (req, res) => {  // Rota POST /alunos


    try {
        const { nome, notas } = req.body;

        let soma = 0;
        for (let i = 0; i < notas.length; i++) {
            soma += notas[i];
        }

        const media = soma / notas.length;  // ?= tipo uma abreviação de um if ou else
        const passoDeano = media > 6 ? "não fez mais que sua obrigação" : "vai apanhar da mãe em casa";

        res.status(200).json({
            nome: nome,
            media: media,
            situacao: passoDeano
        });

    } catch (error) {
        console.error("ERRO:", error);
        res.status(500).json({ ErrorMessage: error.message });
    }
});

app.listen(PORT, () => {
    console.log(` Servidor rodando em http://localhost:${PORT}`);
});
