const express = require('express');
const app = express();
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log('Para parar o servidor, pressione Ctrl+C no terminal.');
});
app.get('/',(req, res) => {
    res.send('Bem-vindo à nossa primeira API Back-End com Express!')
});
app.get('/sobre', (req, res) => {
    res.send('Esta é a pagina "Sobre" da nossa apliacação')
});
app.get('/Joao', (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html lang="pt-BR">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Sobre João</title>
        </head>
        <body>
          <h1>Olá, eu sou o João!</h1>
          <p>Esta é a página dedicada ao João.</p>
          <p>João é um desenvolvedo e sempre está aprendendo algo novo.</p>
          <footer>
            <p>&copy; 2025 João's Page</p>
          </footer>
        </body>
      </html>
    `);
});
const produtos=[
    {id:1, nome:'Teclado Mecanico', preco:450.00},
    {id:2, nome:'Mouse Gamer', preco:150.00},
    {id:3, nome:'Monitor UltraWide', preco:1200.00},
];
app.get ('/api/produtos', (req, res) => {
    res.json(produtos);
});