// RAITHU MITRA AI

// Welcome message
function showMessage() {
    alert("Welcome to Raithu Mitra AI! 🌱");
}

// Farmer registration
function registerFarmer() {
    const name = document.getElementById("farmerName").value;
    const phone = document.getElementById("farmerPhone").value;

    if (name === "" || phone === "") {
        alert("Please enter all details.");
        return;
    }

    alert("Welcome " + name + "! Registration form received.");
}

// Voice assistant
function startVoiceAssistant() {
    if (!("webkitSpeechRecognition" in window)) {
        alert("Voice recognition is not supported in this browser.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "te-IN";
    recognition.start();

    recognition.onresult = function(event) {
        const speech = event.results[0][0].transcript;
        document.getElementById("voiceResult").textContent = speech;
    };
}