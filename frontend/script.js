const backendUrl = "http://127.0.0.1:5000";

async function sendMessage() {
  const username = document.getElementById("username").value;
  const message = document.getElementById("message").value;
  await fetch(`${backendUrl}/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, message }),
  });
  document.getElementById("message").value = "";
  loadMessages();
}

async function loadMessages() {
  const res = await fetch(`${backendUrl}/messages`);
  const messages = await res.json();
  const chatBox = document.getElementById("chat-box");
  chatBox.innerHTML = messages
    .map(m => `<p><b>${m.username}:</b> ${m.message} <small>(${m.timestamp})</small></p>`)
    .join("");
}

setInterval(loadMessages, 2000);
loadMessages();
