const landingPage = document.getElementById("landingPage");
const webcamPage = document.getElementById("webcamPage");
const startEmotionDetection = document.getElementById("startEmotionDetection");
const webcam = document.getElementById("webcam");
const emotionOutput = document.getElementById("emotion");
const chatbot = document.getElementById("chatbot");
const moodInput = document.getElementById("moodInput");
const getFoodSuggestion = document.getElementById("getFoodSuggestion");
const foodSuggestion = document.getElementById("foodSuggestion");
const activityChatbot = document.getElementById("activityChatbot");
const activitySuggestion = document.getElementById("activitySuggestion");

// Transition from landing page to webcam page
startEmotionDetection.addEventListener("click", () => {
  landingPage.classList.add("hidden");
  chatbot.classList.add("hidden");
  activityChatbot.classList.add("hidden");
  webcamPage.classList.remove("hidden");
  startWebcam();
});

// Start webcam stream
async function startWebcam() {
  try {
    const stream = await navigator.mediaDevices.getUser Media({ video: true });
    webcam.srcObject = stream;
    detectEmotion();
  } catch (err) {
    alert("Error accessing webcam: " + err.message);
  }
}

// Dummy emotion detection
function detectEmotion() {
  const emotions = ["Happy", "Sad", "Angry", "Surprised", "Neutral"];
  setInterval(() => {
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    emotionOutput.innerText = randomEmotion;
    suggestActivity(randomEmotion);
  }, 3000); // Change emotion every 3 seconds
}

// Mood-based food suggestions
getFoodSuggestion.addEventListener("click", () => {
  const mood = moodInput.value.toLowerCase();
  const suggestions = {
    happy: "How about a slice of pizza or some ice cream to celebrate?",
    sad: "Comfort food like mac & cheese or chocolate can lift your spirits!",
    angry: "Try calming teas or a bowl of fresh fruit.",
    surprised: "How about trying something exotic, like sushi?",
    neutral: "How about trying something new, like tacos or a salad?",
  };
  foodSuggestion.innerText =
    suggestions[mood] || "Sorry, I don't have a suggestion for that mood!";
});

// Suggest activities based on detected emotion
function suggestActivity(emotion) {
  const activitySuggestions = {
    Happy: "Go for a walk or call a friend to share your joy!",
    Sad: "Consider watching a feel-good movie or reading a book.",
    Angry: "Try some physical exercise or meditation to calm down.",
    Surprised: "Explore something new, like a hobby or a new recipe.",
    Neutral: "How about trying a new activity, like painting or cooking?",
  };
  activitySuggestion.innerText = activitySuggestions[emotion] || "No activity suggestion available.";
  activityChatbot.classList.remove("hidden");
}