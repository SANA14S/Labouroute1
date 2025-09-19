document.getElementById('send-btn').addEventListener('click', sendMessage);
document.getElementById('user-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') sendMessage();
});

async function sendMessage() {
    const userInput = document.getElementById('user-input').value;
    if (!userInput) return;

    // Display the user's message
    displayMessage('User', userInput);

    // Clear the input field
    document.getElementById('user-input').value = '';

    // Call OpenAI API to get response
    try {
        const response = await fetch('/get-chat-response', {  // Backend route to handle API request
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: userInput })
        });

        const data = await response.json();
        displayMessage('Bot', data.reply);
    } catch (error) {
        console.error('Error:', error);
        displayMessage('Bot', 'Sorry, there was an error. Please try again later.');
    }
}

function displayMessage(sender, message) {
    const messageContainer = document.getElementById('messages');
    const newMessage = document.createElement('div');
    newMessage.classList.add('message');
    newMessage.innerHTML = `<strong>${sender}:</strong> ${message}`;
    messageContainer.appendChild(newMessage);
    messageContainer.scrollTop = messageContainer.scrollHeight;
}
