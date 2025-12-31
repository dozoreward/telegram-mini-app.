const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all origins for now (adjust for production)
        methods: ["GET", "POST"]
    }
});

// Game Rooms Store (Simple in-memory for prototype)
// In production, use Redis.
const rooms = {};

io.on('connection', (socket) => {
    console.log(`User Connected: ${socket.id}`);

    // Join a room (Matchmaking or Private)
    socket.on('join_room', (data) => {
        const { roomId, username } = data;
        socket.join(roomId);
        console.log(`User ${username} (${socket.id}) joined room: ${roomId}`);

        // Notify others in room
        socket.to(roomId).emit('user_joined', { username, id: socket.id });

        // Initialize room state if not exists
        if (!rooms[roomId]) {
            rooms[roomId] = {
                players: [],
                gameState: {
                    turn: 0, // Index of player whose turn it is
                    positions: {}, // Player positions
                }
            };
        }
        rooms[roomId].players.push({ id: socket.id, username });

        // If 2 players (or max players), start game
        if (rooms[roomId].players.length === 2) {
             io.to(roomId).emit('game_start', {
                 message: "Game Starting! Let's Roll!",
                 players: rooms[roomId].players
             });
        }
    });

    // Handle Dice Roll
    socket.on('roll_dice', (data) => {
        const { roomId } = data;
        // Logic to verify it's this user's turn would go here

        const diceValue = Math.floor(Math.random() * 6) + 1;
        console.log(`Room ${roomId}: Dice rolled ${diceValue} by ${socket.id}`);

        // Emit result to everyone in the room
        io.to(roomId).emit('dice_rolled', {
            playerId: socket.id,
            value: diceValue,
            message: `Rolled a ${diceValue}!`
        });

        // Here you would verify move validity and update game state...
        // ...

        // Switch turn (simple example)
        // const nextPlayer = ...
        // io.to(roomId).emit('turn_change', { nextPlayerId: ... });
    });

    socket.on('disconnect', () => {
        console.log('User Disconnected', socket.id);
        // Handle player leaving logic (auto-win for opponent, etc.)
    });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
    console.log(`SERVER RUNNING ON PORT ${PORT}`);
});
