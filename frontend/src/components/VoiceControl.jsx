import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const VoiceControl = () => {
  const [listening, setListening] = useState(false);
  const [voice, setVoice] = useState(null);
  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  

  // 🔊 SPEAK FUNCTION
  const speak = (text) => {
  const speech = new SpeechSynthesisUtterance(text);

  const voices = window.speechSynthesis.getVoices();

  // 🔍 female voice find karne ki koshish
  const femaleVoice = voices.find(
    (voice) =>
      voice.name.toLowerCase().includes("samantha")  // Mac female
  );

  if (femaleVoice) {
    speech.voice = femaleVoice;
  }

  speech.lang = "en-IN";
  window.speechSynthesis.speak(speech);
};

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Browser not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.continuous = true;
    recognition.lang = "en-IN";

    recognition.onstart = () => {
      setListening(true);
      speak("Jarvis activated. How can I help you boss?");
    };

    recognition.onresult = (event) => {
      const command =
        event.results[event.results.length - 1][0].transcript.toLowerCase();

      console.log("Heard:", command);

      if (command.includes("home")) {
        speak("Opening home page");
        navigate("/");
      } 
      else if (command.includes("about")) {
        speak("Opening about page");
        navigate("/about");
      } 
      else if (command.includes("contact")) {
        speak("Opening contact page");
        navigate("/contact");
      } 
      else if (command.includes("hello")) {
        speak("Hello boss, what can I do for you?");
      } 
      else if (command.includes("time")) {
        const time = new Date().toLocaleTimeString();
        speak("Current time is " + time);
      } 
      else {
        speak("Sorry boss, I did not understand");
      }
    };

    recognition.onend = () => {
      recognition.start(); // restart
    };

    recognition.start();
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
    speak("Jarvis stopped");
  };

  return (
    <div>
      <button onClick={startListening}>🎤 Start Jarvis</button>
      <button onClick={stopListening}>🛑 Stop</button>

      <p>{listening ? "Listening..." : "Click to start Jarvis"}</p>
    </div>
  );
};

export default VoiceControl;