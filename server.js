const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = 6200;

app.use(express.static(path.join(__dirname, 'views')));

// rota home
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// quem sou eu
app.get('/quemsou', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'quemsou.html'));
});

app.get('/ofertas', (req, res) => {
    const ofertas = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'ofertas.json')));
    let html = fs.readFileSync(path.join(__dirname, 'views', 'ofertas.html'), 'utf8');
    html = html.replace('__DADOS__', JSON.stringify(ofertas));
    res.send(html);
});

app.get('/novos', (req, res) => {
    const novos = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'novos.json')));
    let html = fs.readFileSync(path.join(__dirname, 'views', 'novos.html'), 'utf8');
    html = html.replace('__DADOS__', JSON.stringify(novos));
    res.send(html);
});

app.get('/seminovos', (req, res) => {
    const seminovos = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'seminovos.json')));
    let html = fs.readFileSync(path.join(__dirname, 'views', 'seminovos.html'), 'utf8');
    html = html.replace('__DADOS__', JSON.stringify(seminovos));
    res.send(html);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
