// import React, { useState } from 'react';
// import axios from 'axios';

// const SpeechAnalysis = () => {
//   const [audio, setAudio] = useState(null);
//   const [userSpeech, setUserSpeech] = useState('');
//   const [correctText, setCorrectText] = useState('');
//   const [transcript, setTranscript] = useState('');
//   const [pronunciationScore, setPronunciationScore] = useState(null);
//   const [fluencyScore, setFluencyScore] = useState(null);
  
//   // Handle audio file input
//   const handleAudioChange = (e) => {
//     setAudio(e.target.files[0]);
//   };
  
//   // Handle text input for correct text
//   const handleCorrectTextChange = (e) => {
//     setCorrectText(e.target.value);
//   };

//   // Convert speech to text
//   const handleConvertSpeechToText = async () => {
//     const formData = new FormData();
//     formData.append('audio', audio);
    
//     try {
//       const response = await axios.post('http://localhost:5000/speech-to-text', formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });
//       setTranscript(response.data.transcript);
//     } catch (error) {
//       console.error("Error converting speech to text", error);
//     }
//   };

//   // Check pronunciation (compare user speech with correct text)
//   const handleCheckPronunciation = async () => {
//     const data = { userSpeech: transcript, correctText: correctText };
//     try {
//       const response = await axios.post('http://localhost:5000/check-pronunciation', data);
//       setPronunciationScore(response.data.score);
//     } catch (error) {
//       console.error("Error checking pronunciation", error);
//     }
//   };

//   // Check fluency (compare meaning of user speech and correct text)
//   const handleCheckFluency = async () => {
//     const data = { userSpeech: transcript, correctText: correctText };
//     try {
//       const response = await axios.post('http://localhost:5000/check-fluency', data);
//       setFluencyScore(response.data.fluency_score);
//     } catch (error) {
//       console.error("Error checking fluency", error);
//     }
//   };

//   return (
//     <div className="speech-analysis">
//       <h2>Speech Analysis</h2>
      
//       {/* Audio Upload Section */}
//       <div>
//         <input type="file" accept="audio/*" onChange={handleAudioChange} />
//         <button onClick={handleConvertSpeechToText}>Convert Speech to Text</button>
//       </div>
      
//       {/* Display Transcript */}
//       {transcript && <div><strong>Transcript: </strong><p>{transcript}</p></div>}
      
//       {/* Correct Text Input */}
//       <div>
//         <input 
//           type="text" 
//           placeholder="Enter the correct text" 
//           value={correctText} 
//           onChange={handleCorrectTextChange} 
//         />
//       </div>
      
//       {/* Pronunciation Score */}
//       <div>
//         <button onClick={handleCheckPronunciation}>Check Pronunciation</button>
//         {pronunciationScore && <p>Pronunciation Score: {pronunciationScore.toFixed(2)}%</p>}
//       </div>
      
//       {/* Fluency Score */}
//       <div>
//         <button onClick={handleCheckFluency}>Check Fluency</button>
//         {fluencyScore && <p>Fluency Score: {fluencyScore.toFixed(2)}%</p>}
//       </div>
//     </div>
//   );
// };

// export default SpeechAnalysis;


import React, { useState, useEffect } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import "./SpeechRecognition.css";

// Hindi sentences for pronunciation testing
const sentences = [
  "वह जल्दी घर पहुंचने की कोशिश कर रहा है।",
  "मैंने अपने दोस्त से मिलकर बहुत अच्छा महसूस किया।",
  "समय का प्रबंधन सफलता की कुंजी है।",
  "आपका दिन शुभ हो।",
  "हमें हमेशा अच्छे कार्यों के लिए मेहनत करनी चाहिए।",
];

const SpeechTest = () => {
  const [currentSentence, setCurrentSentence] = useState("");
  const [timer, setTimer] = useState(20);
  const [testActive, setTestActive] = useState(false);
  const [score, setScore] = useState(null);
  const { transcript, resetTranscript } = useSpeechRecognition();

  // Timer to countdown during test
  useEffect(() => {
    if (testActive && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [testActive, timer]);

  // Start the test by selecting a random sentence and resetting values
  const startTest = () => {
    setCurrentSentence(sentences[Math.floor(Math.random() * sentences.length)]);
    setTimer(20);
    setTestActive(true);
    setScore(null);
    resetTranscript();
    SpeechRecognition.startListening({ continuous: true });
  };

  // Stop the test, send data to backend for analysis, and get the pronunciation score
  const stopTest = async () => {
    SpeechRecognition.stopListening();
    setTestActive(false);

    const response = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userSpeech: transcript, correctText: currentSentence }),
    });

    const data = await response.json();
    setScore(data.score);
  };

  return (
    <div className="p-6 bg-yellow-100 rounded-lg text-center">
      <h2 className="text-lg font-bold mb-4 text-green-500">Speech Test</h2>
      {testActive ? (
        <>
          <p className="text-lg font-semibold">{currentSentence}</p>
          <p className="text-red-500">Time Left: {timer}s</p>
          <button onClick={stopTest} className="mt-4 bg-red-500 text-white px-4 py-2 rounded-md">
            Stop Test
          </button>
        </>
      ) : (
        <button onClick={startTest} className="bg-blue-500 text-black px-4 py-2 rounded-md">
          Test Your Pronunciation
        </button>
      )}
      {score !== null && <p className="mt-4 text-green-600 font-bold">Your Score: {score}/100</p>}
    </div>
  );
};

export default SpeechTest;
