const { io } = require("socket.io-client");

const token = "USER_LOGIN_TOKEN";

const socket = io("http://localhost:5000", {
    auth: {
        token: token
    }
});

socket.on("connect", () => {
    console.log("Connected to chat server");

    socket.emit("chatMessage", {
        message: "Hello! This is my first real-time message."
    });
});

socket.on("receiveMessage", (data) => {
    console.log("New Message:", data);
});

socket.on("connect_error", (error) => {
    console.log("Connection Error:", error.message);
});