let chatBox = document.getElementById("chatbox");
let sendButton = document.getElementById("sendbutton");
let chatLog = document.getElementById("chatlog");

sendButton.addEventListener("click", function () {
    let message = chatBox.value;
    
    if (message.trim() !== "") {
        let newMessage = document.createElement("p");
        newMessage.textContent = message;

        chatLog.appendChild(newMessage);
        chatBox.value = "";
    }
});

chatBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        sendButton.click();
    }
});