const socket = io();

const chat = document.getElementById("chat");
const input = document.getElementById("msg");

// Receive messages
socket.on("message", function(msg) {
    addMessage(msg, "other");
});

// Send message
function sendMessage() {
    const message = input.value;

    if (message.trim() !== "") {
        addMessage(message, "user");
        socket.send(message);
        input.value = "";
    }
}

// Add message to chat
function addMessage(text, type) {
    const div = document.createElement("div");
    div.classList.add("message", type);
    div.innerText = text;

    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

// Enter key support
input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});