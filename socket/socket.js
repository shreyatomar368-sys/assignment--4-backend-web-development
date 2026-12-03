const jwt = require("jsonwebtoken");
const eventEmitter = require("../events/eventEmitter");

const setupSocket = (io) => {

    // Authenticate socket connection using JWT
    io.use((socket, next) => {
        try {
            const token = socket.handshake.auth.token;

            if (!token) {
                return next(new Error("Authentication token required"));
            }

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            socket.user = decoded;

            next();

        } catch (error) {
            next(new Error("Invalid or expired token"));
        }
    });

    io.on("connection", (socket) => {

        console.log("User connected:", socket.user.id);

        // Join user's personal room
        socket.join(socket.user.id);

        // Receive chat message
        socket.on("chatMessage", (data) => {

            if (!data || typeof data.message !== "string" ||
                !data.message.trim()) {
                return;
            }

            const chatData = {
                sender: socket.user.id,
                message: data.message.trim(),
                time: new Date()
            };

            // Event-driven feature
            eventEmitter.emit("newMessage", chatData);

            // Send message to all connected clients
            io.emit("receiveMessage", chatData);
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.user.id);
        });
    });
};

module.exports = setupSocket;
