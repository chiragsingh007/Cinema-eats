const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serves frontend files from the 'public' folder

// API endpoint to process incoming orders
app.post('/api/order', (req, res) => {
    const { seat, items, total } = req.body;

    const orderData = {
        seat: seat,
        items: items,
        total: total,
        time: new Date().toLocaleTimeString()
    };

    console.log('🔔 New Order Received:', orderData);

    // Broadcast order in real-time to the Kitchen Display System
    io.emit('new-kitchen-order', orderData);

    res.status(200).json({ status: 'Success', message: 'Order sent to kitchen!' });
});

server.listen(3000, () => {
    console.log('🚀 Cinema Server running at http://localhost:3000');
});