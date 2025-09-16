// server.js

const express = require('express');
const http = require('http');
const path = require('path');
const WebSocket = require('ws'); // Importa a biblioteca WebSocket
const dgram = require('dgram'); // Importa a biblioteca UDP

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server }); // Cria o servidor WebSocket
const udpServer = dgram.createSocket('udp4'); // Cria o socket UDP

// Buffer global para armazenar a última imagem recebida
let latestImageBuffer = null;

const PORT = process.env.PORT || 3000;
const UDP_PORT = process.env.PORT || 3000;

// Configura o Express para servir arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Rota principal (opcional, já que estamos servindo a pasta estática)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Eventos do WebSocket
wss.on('connection', ws => {
    console.log('Novo cliente conectado!');

    // Lida com mensagens recebidas do cliente (navegador ou ESP32)
    ws.on('message', message => {
        console.log('Comando recebido: %s', message);

        // Retransmite a mensagem para todos os clientes conectados (incluindo o ESP32)
        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });

    ws.on('close', () => {
        console.log('Cliente desconectado.');
    });
});

// Inicia o servidor
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

udpServer.bind(UDP_PORT, () => {
    console.log(`Servidor UDP rodando na porta ${UDP_PORT}`);
})

udpServer.on("message", (msg) => {
    // Armazena o buffer da imagem recebida
    latestImageBuffer = Buffer.from(msg);
    console.log("Recebeu!");

    // Envia a imagem para todos os clientes WebSocket conectados
    const base64Image = latestImageBuffer.toString('base64');
    const imageMessage = JSON.stringify({ type: 'image', data: base64Image });
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(imageMessage);
        }
    });
})