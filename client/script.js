const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  input.value = '';

  fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
      },
      body: JSON.stringify({ convertation: [{ role: "user", text: userMessage }] }),
  })
      .then((response) => response.json())
      .then((data) => {
          appendMessage("bot", data.result);
      })
      .catch((error) => {
          console.error("Error:", error);
          appendMessage("bot", "Error occurred while fetching response.");
      });
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  msg.innerHTML = text
      .replace(/\*\*/g, "") // hilangkan bold
      .replace(/^\* (.+)$/gm, "$1");

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
