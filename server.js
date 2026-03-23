const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

app.get("/", (req, res) => {
    res.send("Backend running ✅");
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log("Server running on port", PORT);
});