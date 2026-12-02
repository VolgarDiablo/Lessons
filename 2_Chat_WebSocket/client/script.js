const socket = io("ws://localhost:3001");

const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");
const messagesList = document.getElementById("messages-list");
const userTyping = document.getElementById("user-typing");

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
  userTyping.textContent = "";
});

messageInput.addEventListener("keypress", () => {
  socket.emit("activity", socket.id.substring(0, 5));
});

let activityTimer;

socket.on("activity", (name) => {
  userTyping.textContent = `${name} is typing...`;

  clearTimeout(activityTimer);
  activityTimer = setTimeout(() => {
    userTyping.textContent = "";
  }, 3000);
});
