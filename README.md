# Servidor do Carrinho

Este projeto é um servidor Node.js para controle remoto de um carrinho robô, recebendo comandos do navegador e imagens de uma câmera embarcada (por exemplo, um ESP32).

## Funcionalidades
- Recebe comandos do controle de PS4 conectado ao navegador e envia para o carrinho.
- Recebe imagens binárias via UDP (por exemplo, do ESP32) e exibe em tempo real no navegador.
- Comunicação em tempo real usando WebSocket.

## Como executar
1. Instale as dependências:
	```
	npm install
	```
2. Inicie o servidor:
	```
	node server.js
	```
3. Acesse no navegador:
	```
	http://localhost:3000
	```

O ESP32 deve enviar imagens binárias via UDP para a porta 3000 do servidor.
