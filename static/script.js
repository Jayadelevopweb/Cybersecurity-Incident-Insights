async function askQuestion() {

    const question = document.getElementById("question").value;
    const chatBox = document.getElementById("chat-box");

    if (question.trim() === "") {
        alert("Please enter a question!");
        return;
    }

    // User Message
    chatBox.innerHTML += `
        <div class="user-message">
            👤 ${question}
        </div>
    `;

    document.getElementById("question").value = "";

    // Loading Message
    chatBox.innerHTML += `
        <div class="bot-message" id="loading">
            🤖 Thinking...
        </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch("/ask", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question
            })

        });

        const data = await response.json();

        document.getElementById("loading").remove();

        chatBox.innerHTML += `
            <div class="bot-message">
                🤖 ${data.answer}
            </div>
        `;

    }
    catch(error){

        document.getElementById("loading").remove();

        chatBox.innerHTML += `
            <div class="bot-message">
                ❌ Error: ${error}
            </div>
        `;
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}