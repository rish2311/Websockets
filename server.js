import { WebSocketServer } from "ws";

// We create Zombie HTTP Server
const wss = new WebSocketServer({ port: 8080 });

// Connection event
wss.on('connection', (socket, request) => {
    const ip = request.socket.remoteAddress;
     
    socket.on('message', (rawData) => {
        const message = rawData.toString()
        console.log({ rawData });

        wss.clients.forEach((client) => {
            if(client.readyState === WebSocket.OPEN) client.send(`Server Broadcasts: ${message}`);
        })
    });

    socket.on('error', (err) => {
        console.error(`Error: ${err.message}: ${ip}`);
    })

    socket.on('close', () => {
        console.log('Client disconnected');
    })
});

console.log('WebSocket server is running on ws://localhost:8080');

