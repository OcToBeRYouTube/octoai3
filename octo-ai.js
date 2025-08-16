(function(){
    const apiKey = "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";
    const model = "gpt-4o-mini";

    // Create chat UI
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
    <div id="octo-ai" style="position:fixed;bottom:20px;right:20px;width:320px;height:420px;border:2px solid #000;background:#fdf6e3;border-radius:10px;display:flex;flex-direction:column;overflow:hidden;font-family:sans-serif;z-index:999999;">
      <div style="background:#ffcc00;padding:10px;text-align:center;font-weight:bold;">🐙 OcTo AI</div>
      <div id="chat-box" style="flex:1;padding:10px;overflow-y:auto;background:white;font-size:14px;"></div>
      <div style="display:flex;">
        <input id="chat-input" type="text" placeholder="Ask me something..." style="flex:1;border:none;padding:10px;">
        <button id="chat-send" style="background:#ffcc00;border:none;padding:10px;">Send</button>
      </div>
    </div>
    `;
    document.body.appendChild(wrapper);

    const chatBox = document.getElementById("chat-box");
    const chatInput = document.getElementById("chat-input");
    const chatSend = document.getElementById("chat-send");

    function appendMessage(sender, text) {
        const msg = document.createElement("div");
        msg.style.margin = "5px 0";
        msg.innerHTML = `<b>${sender}:</b> ${text}`;
        chatBox.appendChild(msg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    async function sendMessage() {
        const userText = chatInput.value.trim();
        if (!userText) return;
        appendMessage("You", userText);
        chatInput.value = "";

        appendMessage("OcTo AI", "Thinking...");

        try {
            const res = await fetch("https://api.openai.com/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: model,
                    messages: [
                        {"role": "system", "content": "You are OcTo AI, a helpful and friendly assistant for this site."},
                        {"role": "user", "content": userText}
                    ]
                })
            });

            const data = await res.json();
            const reply = data.choices?.[0]?.message?.content || "Error getting response.";
            chatBox.lastChild.remove(); // remove "Thinking..."
            appendMessage("OcTo AI", reply);
        } catch (err) {
            chatBox.lastChild.remove();
            appendMessage("OcTo AI", "Error talking to server.");
        }
    }

    chatSend.addEventListener("click", sendMessage);
    chatInput.addEventListener("keypress", e => {
        if (e.key === "Enter") sendMessage();
    });
})();
