const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

// Signup event
eventEmitter.on("userRegistered", (user) => {
    console.log("Event: New user registered:", user.email);
});

// Login event
eventEmitter.on("userLoggedIn", (user) => {
    console.log("Event: User logged in:", user.email);
});

// Chat message event
eventEmitter.on("newMessage", (message) => {
    console.log("Event: New chat message:", message);
});

module.exports = eventEmitter;
