import React, { useState, useRef, useEffect } from "react";
import { FiX } from "react-icons/fi";
import robotGif from "../assets/3Danimate.gif";
import robotIcon from "../assets/robot.png";

import { X, Send, MessageCircle } from "lucide-react";

// const ChatPDF = () => {
//   const [query, setQuery] = useState("");
//   const [answer, setAnswer] = useState("");
//   const [open, setOpen] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleAsk = async () => {
//     if (!query.trim()) return;

//     setIsLoading(true);
//     setAnswer("");

//     try {
//       const res = await fetch("https://conv.prowesstics.space/api/askbot/", {
//       const res = await fetch("http://localhost:8000/api/askbot/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ query }),
//       });
//       const result = await res.json();
//       setAnswer(result.answer);
//       setQuery(""); // Clear input after answer is received
//     } catch (err) {
//       setAnswer("Error fetching answer. Please try again.");
//     }

//     setIsLoading(false);
//   };

//   return (
//     <>
//       {/* Chat popup */}
//       {open && (
//         <div className="fixed bottom-20 right-6 w-[500px] max-h-[1000px] bg-white border border-gray-300 rounded-xl shadow-lg p-4 flex flex-col z-40">
//           <div className="flex justify-between items-center mb-2">
//             <h3 className="text-lg font-semibold text-blue-700">Hey, I'm ProSync, How can i help you?</h3>
//             <button onClick={() => setOpen(false)} title="Close">
//               <FiX size={22} className="text-gray-600 hover:text-red-500" />
//             </button>
//           </div>

//           <textarea
//             rows={3}
//             placeholder="Ask a question about any uploaded PDF..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             className="w-full border border-gray-300 rounded p-2 text-sm mb-2"
//           />

//           <button
//             onClick={handleAsk}
//             disabled={isLoading}
//             className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm disabled:opacity-50"
//           >
//             {isLoading ? "Thinking..." : "Ask"}
//           </button>

//           {answer && (
//             <div className="mt-3 text-sm bg-gray-100 p-2 rounded text-gray-800 overflow-auto max-h-[200px]">
//               <strong>Answer:</strong>
//               <p>{answer}</p>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Floating Robot Button (only if closed) */}
//       {!open && (
//         <button
//           onClick={() => setOpen(true)}
//           className="fixed bottom-6 right-6 z-50 bg-white border border-blue-600 p-1 rounded-full shadow-lg transition overflow-hidden"
//           title="Open Chat"
//         >
//           <img
//             src={robotGif}
//             alt="AI Bot"
//             className="w-20 h-18 drop-shadow-md rounded-full bg-white"
//           />
//         </button>
//       )}
//     </>
//   );
// };

// export default ChatPDF;



const ChatPDF = () => {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // const API_URL = "https://conv.prowesstics.space/api"; // Replace with your actual API URL

  // const API_URL = "http://localhost:8000/api"; // Replace with your actual API URL
  const API_URL =
  import.meta.env.VITE_API_URL

  const handleOpen = () => {
    setOpen(true);
    // Clear previous messages and show intro
    setMessages([]);
    setQuery("");
  };


  const messagesEndRef = useRef(null);
useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages, isLoading, open]);

  const handleClose = () => {
    setOpen(false);
    // Clear all messages when closing
    setMessages([]);
    setQuery("");
  };

  const handleAsk = async () => {
    if (!query.trim()) return;

    const userMessage = { type: 'user', content: query };
    setMessages(prev => [...prev, userMessage]);
    
    setIsLoading(true);
    const currentQuery = query;
    setQuery("");

    try {
      const res = await fetch(`${API_URL}/askbot/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: currentQuery }),
      });
      const result = await res.json();
      
      const botMessage = { type: 'bot', content: result.answer };
      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      const errorMessage = { type: 'bot', content: "Error fetching answer. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    }

    setIsLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    <>
      {/* Backdrop Overlay */}
      {open && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-70 z-30 transition-opacity duration-300"
          onClick={handleClose}
        />
      )}

      {/* Chat popup - Centered */}
      {/* Chat popup - Centered */}
{open && (
  <div className="fixed bottom-6 right-6 z-40 w-[400px] h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
    <div
      className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300
                 h-full flex flex-col"   // ← fill height + flex column
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-400 to-cyan-400 p-4 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-green-600 rounded-full border-2 flex items-center justify-center">
            <div className="w-10 h-10 bg-green-600 rounded-full border-2 flex items-center justify-center">
              <img src={robotIcon} alt="Bot" className="w-6 h-6 object-contain" />
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold text-lg">ProSync Bot</h3>
          </div>
        </div>
        <button
          onClick={handleClose}
          className="text-white hover:text-gray-300 transition-colors p-1"
          title="Close"
        >
          <X size={24} />
        </button>
      </div>

      {/* Chat Content (scrolls) */}
      <div className="p-6 bg-gray-50 min-h-[300px] max-h-[500px] overflow-y-auto flex-1 min-h-0">
        {/* Bot Introduction - Always show when chat opens */}
        <div className="flex items-start space-x-3 mb-4">
          <div className="w-8 h-8 bg-green-600 rounded-full border-2 flex items-center justify-center flex-shrink-0">
            <div className="w-10 h-10 bg-green-600 rounded-full border-2 flex items-center justify-center">
              <img src={robotIcon} alt="Bot" className="w-6 h-6 object-contain" />
            </div>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-sm max-w-[280px]">
            <p className="text-gray-700 text-sm">
              👋 I'm an AI chatbot and can find you answers.
            </p>
          </div>
        </div>

        {/* Chat Messages */}
        {messages.map((message, index) => (
          <div key={index} className={`flex items-start space-x-3 mb-4 ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
            {message.type === 'user' ? (
              <>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm">👤</span>
                </div>
                <div className="bg-blue-500 text-white rounded-lg p-3 shadow-sm max-w-[280px]">
                  <p className="text-sm">{message.content}</p>
                </div>
              </>
            ) : (
              <>
                <div className="w-8 h-8 bg-green-600 rounded-full border-2 flex items-center justify-center flex-shrink-0">
                  <div className="w-10 h-10 bg-green-600 rounded-full border-2 flex items-center justify-center">
                    <img src={robotIcon} alt="Bot" className="w-6 h-6 object-contain" />
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm max-w-[280px]">
                  <p className="text-gray-700 text-sm">{message.content}</p>
                </div>
              </>
            )}
          </div>
        ))}

        {/* Loading Animation */}
        {isLoading && (
          <div className="flex items-start space-x-3 mb-4">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
        )}

        {/* autoscroll anchor */}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-200 shrink-0">
        <div className="flex items-end space-x-2">
          <div className="flex-1 relative">
            <textarea
              rows={1}
              placeholder="Write a message"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full border border-gray-300 rounded-full py-3 px-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              style={{ minHeight: '44px', maxHeight: '88px' }}
            />
          </div>
          <button
            onClick={handleAsk}
            disabled={isLoading || !query.trim()}
            className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
            title="Send message"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  </div>
)}


      {/* Floating Robot Button */}
      {!open && (
        <button
          onClick={handleOpen}
          className="fixed bottom-6 right-6 z-50  p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-xl group"
          title="Open Chat"
        >
          <div className="relative">
            <img
            src={robotGif}
            alt="AI Bot"
            className="w-20 h-18 drop-shadow-md border-blue-500px rounded-full bg-white"
          />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          
          {/* Pulse animation */}
          <div className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-20"></div>
        </button>
      )}

     
    </>
  );
};

export default ChatPDF;

