// import React, { useState } from 'react';
// import axios from 'axios';
// import './Chatbot.css';  // Add styling in this file

// const Chatbot = () => {
//     const [messages, setMessages] = useState([]);
//     const [userMessage, setUserMessage] = useState('');
//     const [isLoading, setIsLoading] = useState(false);  // Loading state for bot response
//     const [isChatVisible, setIsChatVisible] = useState(false);  // State for toggling chatbot visibility

//     // Send message to the chatbot API
//     const sendMessage = async (message) => {
//         setMessages((prevMessages) => [
//             ...prevMessages,
//             { text: message, sender: 'user' }
//         ]);
//         setIsLoading(true);  // Set loading to true

//         try {
//             const response = await axios.post('http://localhost:5000/api/chatbot', {
//                 message: message
//             });

//             setMessages((prevMessages) => [
//                 ...prevMessages,
//                 { text: message, sender: 'user' },
//                 { text: response.data.response, sender: 'bot' },
//             ]);
//         } catch (error) {
//             console.error("Error:", error);
//         } finally {
//             setIsLoading(false);  // Set loading to false
//         }
//     };

//     // Handle message input change
//     const handleInputChange = (e) => {
//         setUserMessage(e.target.value);
//     };

//     // Handle send button click
//     const handleSendClick = () => {
//         if (userMessage.trim()) {
//             sendMessage(userMessage);
//             setUserMessage('');
//         }
//     };

//     // Handle Enter key press
//     const handleKeyPress = (e) => {
//         if (e.key === 'Enter' && userMessage.trim()) {
//             sendMessage(userMessage);
//             setUserMessage('');
//         }
//     };

//     // Toggle chatbot visibility
//     const toggleChatVisibility = () => {
//         setIsChatVisible(prevState => !prevState);
//     };

//     return (
//         <div>
//             {/* Circular button to toggle chatbot */}
//             <button 
//                 className="chat-toggle-btn" 
//                 onClick={toggleChatVisibility}
//             >
//                 🗨️
//             </button>

//             {/* Chatbot container */}
//             {isChatVisible && (
//                 <div className="chat-container">
//                     <div className="chatbox">
//                         {messages.map((msg, index) => (
//                             <div
//                                 key={index}
//                                 className={`message ${msg.sender === 'user' ? 'user' : 'bot'}`}
//                             >
//                                 {msg.text}
//                             </div>
//                         ))}
//                         {isLoading && (
//                             <div className="message bot">Typing...</div>
//                         )}
//                     </div>
//                     <div className="input-container">
//                         <input
//                             type="text"
//                             value={userMessage}
//                             onChange={handleInputChange}
//                             onKeyPress={handleKeyPress}
//                             placeholder="Ask me anything about speech therapy..."
//                         />
//                         <button onClick={handleSendClick}>Send</button>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Chatbot;
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./Chatbot.css";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your Speech Therapy Assistant. How can I help?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/chatbot", {
        message: input
      });

      const botMsg = {
        text: res.data.response,
        sender: "bot"
      };

      setMessages(prev => [...prev, botMsg]);

    } catch (err) {
      setMessages(prev => [
        ...prev,
        { text: "Server error. Please try again.", sender: "bot" }
      ]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div>

      {/* Toggle Button */}
      <button
        className="chat-toggle"
        onClick={() => setVisible(!visible)}
      >
        💬
      </button>

      {visible && (
        <div className="chat-wrapper">

          {/* Header */}
          <div className="chat-header">
            <span>Speech Therapy Assistant</span>
            <button onClick={() => setVisible(false)}>✖</button>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`msg ${msg.sender}`}>
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="msg bot typing">
                Typing...
              </div>
            )}

            <div ref={messagesEndRef}></div>
          </div>

          {/* Input */}
          <div className="chat-input">
            <input
              type="text"
              value={input}
              placeholder="Ask about speech therapy..."
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />

            <button onClick={sendMessage}>
              Send
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default Chatbot;