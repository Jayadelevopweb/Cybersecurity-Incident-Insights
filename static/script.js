// ===============================
// ENTER KEY SUPPORT
// ===============================

document.getElementById("question").addEventListener("keydown", function(event){

    if(event.key==="Enter"){

        event.preventDefault();

        askQuestion();

    }

});

// ===============================
// MAIN FUNCTION
// ===============================

async function askQuestion() {

    const input = document.getElementById("question");

    const question = input.value.trim();

    const chatBox = document.getElementById("chat-box");

    if(question===""){

        input.focus();

        return;

    }

    // User Message

    chatBox.innerHTML += `
        <div class="user-message">
            👤 <strong>You</strong><br><br>
            ${question}
        </div>
    `;

    input.value="";

    input.focus();

    // Loading

    chatBox.innerHTML += `
        <div class="bot-message" id="loading">
            🤖 <strong>CyberShield AI</strong><br><br>
            🔍 Analyzing Incident...
        </div>
    `;

    chatBox.scrollTop=chatBox.scrollHeight;

    try{

        const response=await fetch("/ask",{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                question:question

            })

        });

        const data=await response.json();

        document.getElementById("loading").remove();

        chatBox.innerHTML+=`

        <div class="bot-message">

            🛡️ <strong>CyberShield AI</strong><br><br>

            ${data.answer}

        </div>

        `;

    }

    catch(error){

        document.getElementById("loading").remove();

        chatBox.innerHTML+=`

        <div class="bot-message">

            ❌ <strong>Error</strong><br><br>

            Unable to connect to the AI server.

        </div>

        `;

    }

    chatBox.scrollTop=chatBox.scrollHeight;

}
// Press Enter to Analyze
document.getElementById("question").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        askQuestion();
    }

});

// Quick Question Buttons
function setQuestion(question) {

    document.getElementById("question").value = question;

    askQuestion();

}
// ================= Dashboard Charts =================

window.addEventListener("load", function () {

    // Attack Types Pie Chart
    new Chart(document.getElementById("attackChart"), {
        type: "pie",
        data: {
            labels: [
                "Phishing",
                "Malware",
                "SQL Injection",
                "DDoS",
                "Insider Threat"
            ],
            datasets: [{
                data: [12, 8, 5, 6, 4],
                backgroundColor: [
                    "#00E5FF",
                    "#00C853",
                    "#FF5252",
                    "#FFD600",
                    "#7C4DFF"
                ]
            }]
        },
        options: {
            responsive: true
        }
    });

    // Severity Bar Chart
    new Chart(document.getElementById("severityChart"), {
        type: "bar",
        data: {
            labels: ["Low", "Medium", "High", "Critical"],
            datasets: [{
                label: "Incidents",
                data: [5, 8, 12, 3],
                backgroundColor: "#00E5FF"
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

});