const socket = io("ws://localhost:3001");

const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");
const messagesList = document.getElementById("messages-list");

const TimeSendMessage = new Date().toLocaleTimeString("ru-RU", {
  hour: "2-digit",
  minute: "2-digit",
});

function sendMessage(e) {
  e.preventDefault();
  if (messageInput.value) {
    socket.emit("message", messageInput.value);
    messageInput.value = "";
  }
}

messageForm.addEventListener("submit", sendMessage);

socket.on("message", (data) => {
  messagesList.innerHTML += `<li style="display:flex; justify-content: space-between;"><span>${data}</span><span>${TimeSendMessage}</span></li>`;
});
