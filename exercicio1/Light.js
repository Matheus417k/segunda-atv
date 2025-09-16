const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/usuarios/novo', (req, res) => {  // Rota POST /usuarios/novo
    try {
        const { nome, email, senha } = req.body;

        if (!nome || nome.length < 3) {
            return res.status(400).json({ error: "seu nome deve ter pelo menos 3 letras." });
        }
        if (!email || !email.includes('@')) {
            return res.status(400).json({ error: "O email deve ter '@'." });
        }
        if (!senha || senha.length < 4) {
            return res.status(400).json({ error: "utilize uma senha de pelo menos 4 ." });
        }

        let usuarios = []; 
        const filePath = './usuarios.json';

        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf-8'); // verificação se o arquivo ta vazio
            usuarios = data ? JSON.parse(data) : []; 
        } else {

            fs.writeFileSync(filePath, JSON.stringify([])); 
             // Se o arquivo não existe, ele cria como se fosse um valor vazio e o salva
        }

        const novoUsuario = { nome, email, senha };
        usuarios.push(novoUsuario);

        
        fs.writeFileSync(filePath, JSON.stringify(usuarios, null, 2)); 
        
        res.status(201).json({
            mensagem: "você foi cadastrado no sistema",
            usuario: novoUsuario
        });

    } catch (error) {
        console.error("ERRO:", error);
        res.status(500).json({ ErrorMessage: error.message });
    }
});

app.listen(PORT, () => {
    console.log(` Servidor rodando em http://localhost:${PORT}`);
});