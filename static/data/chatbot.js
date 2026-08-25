async function sendMessage() {

    const input = document.getElementById("chatInput");
    const messages = document.getElementById("chatMessages");

    const question = input.value.trim();

    if (question === "") return;

    messages.innerHTML += `
        <div class="user-msg">
            <b>You:</b> ${question}
        </div>
    `;

    input.value = "";

    const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: question
        })
    });

    const data = await response.json();

    messages.innerHTML += `
        <div class="bot-msg">
            <b>AI:</b> ${data.answer}
        </div>
    `;

    messages.scrollTop = messages.scrollHeight;
}