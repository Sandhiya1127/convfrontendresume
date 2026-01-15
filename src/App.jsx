// // import React, { useState } from "react";
// // import './index.css';
// // import Sidebar from "./components/Sidebar";
// // import ChatPage from "./components/Chatpage";
// // import DatabaseConnectModal from "./components/DatabaseConnectModal";
// // import { Toaster, toast } from 'react-hot-toast';

// // export default function App() {
// //   const [conversationsData, setConversationsData] = useState(() => {
// //     const initialConvId = "conv-" + Date.now();
// //     return [
// //       {
// //         id: initialConvId,
// //         label: "New Conversation",
// //         date: new Date().toLocaleString(),
// //         messages: [
// //           {
// //             role: "assistant",
// //             content: "Hello! How can I assist you today?",
// //             timestamp: Date.now(),
// //             initial: true
// //           }
// //         ],
// //         selected: true,
// //       },
// //     ];
// //   });

// //   const [activeConversationId, setActiveConversationId] = useState(conversationsData[0].id);
// //   const [uploadedFilename, setUploadedFilename] = useState("");
// //   const [isDbModalOpen, setIsDbModalOpen] = useState(false);
// //   const [connectedDbDetails, setConnectedDbDetails] = useState(null);
// //   const [activeSource, setActiveSource] = useState("none");

// //   const handleSelectConversation = (id) => {
// //     setActiveConversationId(id);
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv => ({
// //         ...conv,
// //         selected: conv.id === id,
// //       }))
// //     );
// //   };

// //   const handleNewChat = () => {
// //     const newId = "conv-" + Date.now();
// //     const newConversation = {
// //       id: newId,
// //       label: "New Conversation",
// //       date: new Date().toLocaleString(),
// //       messages: [
// //         {
// //           role: "assistant",
// //           content: "Hello! How can I assist you in this new chat?",
// //           timestamp: Date.now(),
// //           initial: true
// //         }
// //       ],
// //       selected: true,
// //     };

// //     setConversationsData(prevConversations => [
// //       newConversation,
// //       ...prevConversations.map(conv => ({ ...conv, selected: false }))
// //     ]);

// //     setActiveConversationId(newId);
// //     setUploadedFilename("");
// //     setActiveSource("none");
// //     setConnectedDbDetails(null);
// //     toast.dismiss('uploading-file');
// //     toast.dismiss('db-connection');
// //   };

// //   const handleUpdateConversationLabel = (conversationId, newLabel) => {
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv =>
// //         conv.id === conversationId ? { ...conv, label: newLabel } : conv
// //       )
// //     );
// //   };

// //   const handleFileUploaded = (data) => {
// //     if (data.filename) {
// //       setUploadedFilename(data.filename);
// //       setActiveSource("file");
// //       setConnectedDbDetails(null);
// //       toast.success(`File "${data.filename}" uploaded successfully!`, { id: 'uploading-file' });
// //     }
// //   };

// //   const handleFileUploadError = (fileName) => {
// //     setActiveSource("none");
// //     setConnectedDbDetails(null);
// //     toast.error(`Failed to upload "${fileName}". Please try again.`, { id: 'uploading-file' });
// //   };

// //   const handleDbConnect = (details) => {
// //     setConnectedDbDetails(details);
// //     setActiveSource("database");
// //     // toast.success("Successfully connected to database!", { id: 'db-connection' });
// //   };

// //   return (
// //     <div className="flex h-screen w-screen">
// //       <Toaster position="top-center" reverseOrder={false} />
// //       <Sidebar
// //         conversations={conversationsData}
// //         onSelectConversation={handleSelectConversation}
// //         onNewChat={handleNewChat}
// //         onFileUploaded={handleFileUploaded}
// //         onOpenDbModal={() => setIsDbModalOpen(true)}
// //         activeSource={activeSource}
// //         onFileUploadSuccess={(fileName) => handleFileUploaded({ filename: fileName })}
// //         onFileUploadError={handleFileUploadError}
// //       />
// //       <ChatPage
// //         activeConversationId={activeConversationId}
// //         conversationsData={conversationsData}
// //         setConversationsData={setConversationsData}
// //         onUpdateConversationLabel={handleUpdateConversationLabel}
// //         uploadedFilename={uploadedFilename}
// //         activeSource={activeSource}
// //         connectedDbDetails={connectedDbDetails}
// //       />
// //       <DatabaseConnectModal
// //         isOpen={isDbModalOpen}
// //         onClose={() => setIsDbModalOpen(false)}
// //         onConnect={handleDbConnect}
// //       />
// //     </div>
// //   );
// // }

// // import React, { useState } from "react";
// // import './index.css';
// // import Sidebar from "./components/Sidebar";
// // import ChatPage from "./components/Chatpage";
// // import DatabaseConnectModal from "./components/DatabaseConnectModal";
// // import { Toaster, toast } from 'react-hot-toast';

// // export default function App() {
// //   const [conversationsData, setConversationsData] = useState(() => {
// //     const initialConvId = "conv-" + Date.now();
// //     return [
// //       {
// //         id: initialConvId,
// //         label: "New Conversation",
// //         date: new Date().toLocaleString(),
// //         messages: [
// //           {
// //             role: "assistant",
// //             content: "Hello! How can I assist you today?",
// //             timestamp: Date.now(),
// //             initial: true
// //           }
// //         ],
// //         selected: true,
// //       },
// //     ];
// //   });

// //   const [activeConversationId, setActiveConversationId] = useState(conversationsData[0].id);
// //   const [uploadedFilename, setUploadedFilename] = useState("");
// //   const [isDbModalOpen, setIsDbModalOpen] = useState(false);
// //   const [connectedDbDetails, setConnectedDbDetails] = useState(null);
// //   const [activeSource, setActiveSource] = useState("none");

// //   const handleSelectConversation = (id) => {
// //     setActiveConversationId(id);
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv => ({
// //         ...conv,
// //         selected: conv.id === id,
// //       }))
// //     );
// //   };

// //   const handleNewChat = () => {
// //     const newId = "conv-" + Date.now();
// //     const newConversation = {
// //       id: newId,
// //       label: "New Conversation",
// //       date: new Date().toLocaleString(),
// //       messages: [
// //         {
// //           role: "assistant",
// //           content: "Hello! How can I assist you in this new chat?",
// //           timestamp: Date.now(),
// //           initial: true
// //         }
// //       ],
// //       selected: true,
// //     };

// //     setConversationsData(prevConversations => [
// //       newConversation,
// //       ...prevConversations.map(conv => ({ ...conv, selected: false }))
// //     ]);

// //     setActiveConversationId(newId);
// //     setUploadedFilename("");
// //     setActiveSource("none");
// //     setConnectedDbDetails(null);
// //     toast.dismiss('uploading-file');
// //     toast.dismiss('db-connection');
// //   };

// //   const handleUpdateConversationLabel = (conversationId, newLabel) => {
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv =>
// //         conv.id === conversationId ? { ...conv, label: newLabel } : conv
// //       )
// //     );
// //   };

// //   const handleFileUploaded = (data) => {
// //     if (data.filename) {
// //       setUploadedFilename(data.filename);
// //       setActiveSource("file");
// //       setConnectedDbDetails(null);
// //       // toast.success(`File "${data.filename}" uploaded successfully!`, { id: 'uploading-file' });
// //     }
// //   };

// //   const handleFileUploadError = (fileName) => {
// //     setActiveSource("none");
// //     setConnectedDbDetails(null);
// //     toast.error(`Failed to upload "${fileName}". Please try again.`, { id: 'uploading-file' });
// //   };

// //   const handleDbConnect = (details) => {
// //     setConnectedDbDetails(details);
// //     setActiveSource("database");
// //     // toast.success("Successfully connected to database!", { id: 'db-connection' });
// //   };

// //   return (
// //     <div className="flex h-screen w-screen">
// //       <Toaster position="top-center" reverseOrder={false} />
// //       <Sidebar
// //         conversations={conversationsData}
// //         onSelectConversation={handleSelectConversation}
// //         onNewChat={handleNewChat}
// //         onFileUploaded={handleFileUploaded}
// //         onOpenDbModal={() => setIsDbModalOpen(true)}
// //         activeSource={activeSource}
// //         onFileUploadSuccess={(fileName) => handleFileUploaded({ filename: fileName })}
// //         onFileUploadError={handleFileUploadError}
// //       />
// //       <ChatPage
// //         activeConversationId={activeConversationId}
// //         conversationsData={conversationsData}
// //         setConversationsData={setConversationsData}
// //         onUpdateConversationLabel={handleUpdateConversationLabel}
// //         uploadedFilename={uploadedFilename}
// //         activeSource={activeSource}
// //         connectedDbDetails={connectedDbDetails}
// //       />
// //       <DatabaseConnectModal
// //         isOpen={isDbModalOpen}
// //         onClose={() => setIsDbModalOpen(false)}
// //         onConnect={handleDbConnect}
// //       />
// //     </div>
// //   );
// // }




// // // App.jsx
// // import React, { useState } from "react";
// // import './index.css';
// // import Sidebar from "./components/Sidebar";
// // import ChatPage from "./components/ChatPage";
// // import DatabaseConnectModal from "./components/DatabaseConnectModal";
// // import { Toaster, toast } from 'react-hot-toast';

// // export default function App() {
// //   const [conversationsData, setConversationsData] = useState(() => {
// //     const initialConvId = "conv-" + Date.now();
// //     return [
// //       {
// //         id: initialConvId,
// //         label: "New Conversation",
// //         date: new Date().toLocaleString(),
// //         messages: [
// //           {
// //             role: "assistant",
// //             content: "Hello! How can I assist you today?",
// //             timestamp: Date.now(),
// //             initial: true
// //           }
// //         ],
// //         selected: true,
// //       },
// //     ];
// //   });

// //   const [activeConversationId, setActiveConversationId] = useState(conversationsData[0].id);
// //   const [uploadedFilename, setUploadedFilename] = useState("");
// //   const [isDbModalOpen, setIsDbModalOpen] = useState(false);
// //   const [connectedDbDetails, setConnectedDbDetails] = useState(null);
// //   const [activeSource, setActiveSource] = useState("none");

// //   const handleSelectConversation = (id) => {
// //     setActiveConversationId(id);
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv => ({
// //         ...conv,
// //         selected: conv.id === id,
// //       }))
// //     );
// //   };

// //   const handleNewChat = () => {
// //     const newId = "conv-" + Date.now();
// //     const newConversation = {
// //       id: newId,
// //       label: "New Conversation",
// //       date: new Date().toLocaleString(),
// //       messages: [
// //         {
// //           role: "assistant",
// //           content: "Hello! How can I assist you in this new chat?",
// //           timestamp: Date.now(),
// //           initial: true
// //         }
// //       ],
// //       selected: true,
// //     };

// //     setConversationsData(prevConversations => [
// //       newConversation,
// //       ...prevConversations.map(conv => ({ ...conv, selected: false }))
// //     ]);

// //     setActiveConversationId(newId);
// //     setUploadedFilename("");
// //     setActiveSource("none");
// //     setConnectedDbDetails(null);
// //     toast.dismiss('uploading-file');
// //     toast.dismiss('db-connection');
// //   };

// //   const handleUpdateConversationLabel = (conversationId, newLabel) => {
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv =>
// //         conv.id === conversationId ? { ...conv, label: newLabel } : conv
// //       )
// //     );
// //   };

// //   const handleFileUploaded = (data) => {
// //     if (data.filename) {
// //       setUploadedFilename(data.filename);
// //       setActiveSource("file");
// //       setConnectedDbDetails(null);
// //     }
// //   };

// //   const handleDbConnect = (details) => {
// //     setConnectedDbDetails(details);
// //     setActiveSource("database");
// //   };

// //   return (
// //     <div className="flex h-screen w-screen">
// //       <Toaster position="top-center" reverseOrder={false} />
// //       <Sidebar
// //         conversations={conversationsData}
// //         onSelectConversation={handleSelectConversation}
// //         onNewChat={handleNewChat}
// //         onFileUploaded={handleFileUploaded}
// //         onOpenDbModal={() => setIsDbModalOpen(true)}
// //         activeSource={activeSource}
// //       />
// //       <ChatPage
// //         activeConversationId={activeConversationId}
// //         conversationsData={conversationsData}
// //         setConversationsData={setConversationsData}
// //         onUpdateConversationLabel={handleUpdateConversationLabel}
// //         uploadedFilename={uploadedFilename}
// //         activeSource={activeSource}
// //         connectedDbDetails={connectedDbDetails}
// //       />
// //       <DatabaseConnectModal
// //         isOpen={isDbModalOpen}
// //         onClose={() => setIsDbModalOpen(false)}
// //         onConnect={handleDbConnect}
// //       />
// //     </div>
// //   );
// // }




// // import React, { useState } from "react";
// // import './index.css';
// // import Sidebar from "./components/Sidebar";
// // import ChatPage from "./components/Chatpage";
// // import DatabaseConnectModal from "./components/DatabaseConnectModal";
// // import { Toaster, toast } from 'react-hot-toast';
// // import ChatPDF from "./components/Chatpdf"; 


// // export default function App() {
  
// //   const [conversationsData, setConversationsData] = useState(() => {
// //     const initialConvId = "conv-" + Date.now();
// //     return [
// //       {
// //         id: initialConvId,
// //         label: "New Conversation",
// //         date: new Date().toLocaleString(),
// //         messages: [
// //           {
// //             role: "assistant",
// //             content: "Hello! How can I assist you today?",
// //             timestamp: Date.now(),
// //             initial: true
// //           }
// //         ],
// //         selected: true,
// //       },
// //     ];
// //   });

// //   const [activeConversationId, setActiveConversationId] = useState(conversationsData[0].id);
// //   const [uploadedFilename, setUploadedFilename] = useState("");
// //   const [isDbModalOpen, setIsDbModalOpen] = useState(false);
// //   const [connectedDbDetails, setConnectedDbDetails] = useState(null);
// //   const [activeSource, setActiveSource] = useState("none");

// //   const handleSelectConversation = (id) => {
// //     setActiveConversationId(id);
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv => ({
// //         ...conv,
// //         selected: conv.id === id,
// //       }))
// //     );
// //   };

// //   const handleNewChat = () => {
// //     const newId = "conv-" + Date.now();
// //     const newConversation = {
// //       id: newId,
// //       label: "New Conversation",
// //       date: new Date().toLocaleString(),
// //       messages: [
// //         {
// //           role: "assistant",
// //           content: "Hello! How can I assist you in this new chat?",
// //           timestamp: Date.now(),
// //           initial: true
// //         }
// //       ],
// //       selected: true,
// //     };

// //     setConversationsData(prevConversations => [
// //       newConversation,
// //       ...prevConversations.map(conv => ({ ...conv, selected: false }))
// //     ]);

// //     setActiveConversationId(newId);
// //     setUploadedFilename("");
// //     setActiveSource("none");
// //     setConnectedDbDetails(null);
// //     toast.dismiss('uploading-file');
// //     toast.dismiss('db-connection');
// //   };

// //   const handleUpdateConversationLabel = (conversationId, newLabel) => {
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv =>
// //         conv.id === conversationId ? { ...conv, label: newLabel } : conv
// //       )
// //     );
// //   };

// //   const handleFileUploaded = (data) => {
// //   const sessionId = sessionStorage.getItem("session_id");
// //   if (data?.message?.includes("PDF uploaded and indexed")) {
// //     setUploadedFilename(sessionId + "_pdf");
// //     setActiveSource("pdf");
// //     setConnectedDbDetails(null);
// //   } else if (data.filename) {
// //     setUploadedFilename(data.filename);
// //     setActiveSource("file");
// //     setConnectedDbDetails(null);
// //   }
// // };


// //   const handleFileUploadError = (fileName) => {
// //     setActiveSource("none");
// //     setConnectedDbDetails(null);
// //     // toast.error(Failed to upload "${fileName}". Please try again., { id: 'uploading-file' });
// //   };

// //   const handleDbConnect = (details) => {
// //     setConnectedDbDetails(details);
// //     setActiveSource("database");
// //     // toast.success("Successfully connected to database!", { id: 'db-connection' });
// //   };

// //   return (
// //     <div className="flex h-screen w-screen">
// //       <Toaster position="top-center" reverseOrder={false} />
// //       <Sidebar
// //         conversations={conversationsData}
// //         onSelectConversation={handleSelectConversation}
// //         onNewChat={handleNewChat}
// //         onFileUploaded={handleFileUploaded}
// //         onOpenDbModal={() => setIsDbModalOpen(true)}
// //         activeSource={activeSource}
// //         onFileUploadSuccess={(fileName) => handleFileUploaded({ filename: fileName })}
// //         onFileUploadError={handleFileUploadError}
// //       />
// //       <ChatPage
// //         activeConversationId={activeConversationId}
// //         conversationsData={conversationsData}
// //         setConversationsData={setConversationsData}
// //         onUpdateConversationLabel={handleUpdateConversationLabel}
// //         uploadedFilename={uploadedFilename}
// //         activeSource={activeSource}
// //         connectedDbDetails={connectedDbDetails}
// //       />
// //       <DatabaseConnectModal
// //         isOpen={isDbModalOpen}
// //         onClose={() => setIsDbModalOpen(false)}
// //         onConnect={handleDbConnect}
// //       />
// //        <ChatPDF />
// //     </div>
// //   );
// // }

// // import React, { useState, useEffect } from "react";
// // import './index.css';
// // import Sidebar from "./components/Sidebar";
// // import ChatPage from "./components/Chatpage";
// // import DatabaseConnectModal from "./components/DatabaseConnectModal";
// // import { Toaster, toast } from 'react-hot-toast';
// // import ChatPDF from "./components/Chatpdf";
// // import LoginPage from "./components/Loginpage";

// // export default function App() {
// //   const [isLoggedIn, setIsLoggedIn] = useState(false);

// //   const handleLogin = () => {
// //     setIsLoggedIn(true);
// //   };

// //   const [conversationsData, setConversationsData] = useState(() => {
// //     const initialConvId = "conv-" + Date.now();
// //     return [
// //       {
// //         id: initialConvId,
// //         label: "New Conversation",
// //         date: new Date().toLocaleString(),
// //         messages: [
// //           {
// //             role: "assistant",
// //             content: "Hello! How can I assist you today?",
// //             timestamp: Date.now(),
// //             initial: true
// //           }
// //         ],
// //         selected: true,
// //       },
// //     ];
// //   });

// //   const [activeConversationId, setActiveConversationId] = useState(conversationsData[0].id);
// //   const [uploadedFilename, setUploadedFilename] = useState("");
// //   const [isDbModalOpen, setIsDbModalOpen] = useState(false);
// //   const [connectedDbDetails, setConnectedDbDetails] = useState(null);
// //   const [activeSource, setActiveSource] = useState("none");


// //    useEffect(() => {
// //     async function autoConnectDb() {
// //       try {
// //         console.log("⚡ Auto-connecting to database…");
// //         const resp = await fetch("http://localhost:9000/api/connect_database/", {
// //           method: "POST", // backend expects POST even if creds are static
// //           headers: { "Content-Type": "application/json" },
// //           body: JSON.stringify({ user_id: "static_user" }) // body ignored, backend uses STATIC_DB
// //         });
// //         const data = await resp.json();
// //         if (resp.ok) {
// //           console.log("✅ Auto DB connection successful:", data);
// //           setActiveSource("database");
// //           setConnectedDbDetails({ session_id: data.session_id }); // optional, so you can use later
// //           sessionStorage.setItem("db_session_id", data.session_id);
// //         } else {
// //           console.error("❌ DB auto-connect failed:", data);
// //         }
// //       } catch (err) {
// //         console.error("💥 Auto DB connect error:", err);
// //       }
// //     }

// //     autoConnectDb();
// //   }, []); 
// //   // ⬆️⬆️ END OF useEffect BLOCK

// //   const handleSelectConversation = (id) => {
// //     setActiveConversationId(id);
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv => ({
// //         ...conv,
// //         selected: conv.id === id,
// //       }))
// //     );
// //   };

// //   const handleNewChat = () => {
// //     const newId = "conv-" + Date.now();
// //     const newConversation = {
// //       id: newId,
// //       label: "New Conversation",
// //       date: new Date().toLocaleString(),
// //       messages: [
// //         {
// //           role: "assistant",
// //           content: "Hello! How can I assist you in this new chat?",
// //           timestamp: Date.now(),
// //           initial: true
// //         }
// //       ],
// //       selected: true,
// //     };

// //     setConversationsData(prevConversations => [
// //       newConversation,
// //       ...prevConversations.map(conv => ({ ...conv, selected: false }))
// //     ]);

// //     setActiveConversationId(newId);
// //     setUploadedFilename("");
// //     setActiveSource("none");
// //     setConnectedDbDetails(null);
// //     toast.dismiss('uploading-file');
// //     toast.dismiss('db-connection');
// //   };

// //   const handleUpdateConversationLabel = (conversationId, newLabel) => {
// //     setConversationsData(prevConversations =>
// //       prevConversations.map(conv =>
// //         conv.id === conversationId ? { ...conv, label: newLabel } : conv
// //       )
// //     );
// //   };

// //   const handleFileUploaded = (data) => {
// //     const sessionId = sessionStorage.getItem("session_id");
// //     if (data?.message?.includes("PDF uploaded and indexed")) {
// //       setUploadedFilename(sessionId + "_pdf");
// //       setActiveSource("pdf");
// //       setConnectedDbDetails(null);
// //     } else if (data.filename) {
// //       setUploadedFilename(data.filename);
// //       setActiveSource("file");
// //       setConnectedDbDetails(null);
// //     }
// //   };

// //   const handleFileUploadError = (fileName) => {
// //     setActiveSource("none");
// //     setConnectedDbDetails(null);
// //     // toast.error(Failed to upload "${fileName}". Please try again., { id: 'uploading-file' });
// //   };

// //   const handleDbConnect = (details) => {
// //     setConnectedDbDetails(details);
// //     setActiveSource("database");
// //     // toast.success("Successfully connected to database!", { id: 'db-connection' });
// //   };

// //   if (!isLoggedIn) {
// //     return <LoginPage onLogin={handleLogin} />;
// //   }

// //   return (
// //     <div className="flex h-screen w-screen">
// //       <Toaster position="top-center" reverseOrder={false} />
// //       <Sidebar
// //         conversations={conversationsData}
// //         onSelectConversation={handleSelectConversation}
// //         onNewChat={handleNewChat}
// //         onFileUploaded={handleFileUploaded}
// //         onOpenDbModal={() => setIsDbModalOpen(true)}
// //         activeSource={activeSource}
// //         setActiveSource={setActiveSource} 
// //         onFileUploadSuccess={(fileName) => handleFileUploaded({ filename: fileName })}
// //         onFileUploadError={handleFileUploadError}
// //       />
// //       <ChatPage
// //         activeConversationId={activeConversationId}
// //         conversationsData={conversationsData}
// //         setConversationsData={setConversationsData}
// //         onUpdateConversationLabel={handleUpdateConversationLabel}
// //         uploadedFilename={uploadedFilename}
// //         activeSource={activeSource}
// //         setActiveSource={setActiveSource} 
// //         connectedDbDetails={connectedDbDetails}
// //       />
// //       <DatabaseConnectModal
// //         isOpen={isDbModalOpen}
// //         onClose={() => setIsDbModalOpen(false)}
// //         onConnect={handleDbConnect}
// //       />
// //       {/* <ChatPDF /> */}
// //     </div>
// //   );
// // }

// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import './index.css';
// import Sidebar from "./components/Sidebar";
// import ChatPage from "./components/Chatpage";
// import DatabaseConnectModal from "./components/DatabaseConnectModal";
// import { Toaster, toast } from 'react-hot-toast';
// import LoginPage from "./components/Loginpage";
// import MainPage from "./components/Mainpage";     // Landing page
// import RegisterPage from "./components/RegisterPage"; // Signup page

// export default function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const handleLogin = () => setIsLoggedIn(true);
//   const handleLogout = () => setIsLoggedIn(false);

//   // --- Conversation State (same as your old code) ---
//   const [conversationsData, setConversationsData] = useState(() => {
//     const initialConvId = "conv-" + Date.now();
//     return [
//       {
//         id: initialConvId,
//         label: "New Conversation",
//         date: new Date().toLocaleString(),
//         messages: [
//           {
//             role: "assistant",
//             content: "Hello! How can I assist you today?",
//             timestamp: Date.now(),
//             initial: true
//           }
//         ],
//         selected: true,
//       },
//     ];
//   });

//   const [activeConversationId, setActiveConversationId] = useState(conversationsData[0].id);
//   const [uploadedFilename, setUploadedFilename] = useState("");
//   const [isDbModalOpen, setIsDbModalOpen] = useState(false);
//   const [connectedDbDetails, setConnectedDbDetails] = useState(null);
//   const [activeSource, setActiveSource] = useState("none");

//   // Auto DB connect (kept from your old code)
//   useEffect(() => {
//     async function autoConnectDb() {
//       try {
//         const resp = await fetch("http://localhost:9000/api/connect_database/", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ user_id: "static_user" })
//         });
//         const data = await resp.json();
//         if (resp.ok) {
//           setActiveSource("database");
//           setConnectedDbDetails({ session_id: data.session_id });
//           sessionStorage.setItem("db_session_id", data.session_id);
//         }
//       } catch (err) {
//         console.error("💥 Auto DB connect error:", err);
//       }
//     }
//     autoConnectDb();
//   }, []);

//   // Chat handlers (same as before)
//   const handleSelectConversation = (id) => setActiveConversationId(id);
//   const handleNewChat = () => {
//     const newId = "conv-" + Date.now();
//     const newConversation = {
//       id: newId,
//       label: "New Conversation",
//       date: new Date().toLocaleString(),
//       messages: [
//         {
//           role: "assistant",
//           content: "Hello! How can I assist you in this new chat?",
//           timestamp: Date.now(),
//           initial: true
//         }
//       ],
//       selected: true,
//     };

//     setConversationsData(prevConversations => [
//       newConversation,
//       ...prevConversations.map(conv => ({ ...conv, selected: false }))
//     ]);

//     setActiveConversationId(newId);
//     setUploadedFilename("");
//     setActiveSource("none");
//     setConnectedDbDetails(null);
//     toast.dismiss('uploading-file');
//     toast.dismiss('db-connection');
//   };

//   const handleUpdateConversationLabel = (id, newLabel) => {
//     setConversationsData(prev =>
//       prev.map(conv => conv.id === id ? { ...conv, label: newLabel } : conv)
//     );
//   };

//   const handleFileUploaded = (data) => {
//     const sessionId = sessionStorage.getItem("session_id");
//     if (data?.message?.includes("PDF uploaded and indexed")) {
//       setUploadedFilename(sessionId + "_pdf");
//       setActiveSource("pdf");
//       setConnectedDbDetails(null);
//     } else if (data.filename) {
//       setUploadedFilename(data.filename);
//       setActiveSource("file");
//       setConnectedDbDetails(null);
//     }
//   };

//   const handleFileUploadError = () => {
//     setActiveSource("none");
//     setConnectedDbDetails(null);
//   };

//   const handleDbConnect = (details) => {
//     setConnectedDbDetails(details);
//     setActiveSource("database");
//   };

//   return (
//     <Router>
//       <Toaster position="top-center" reverseOrder={false} />

//       <Routes>
//         {/* 🌟 Public Pages */}
//         {/* <Route path="/" element={<MainPage />} /> */}
//         <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
//         <Route path="/main" element={<MainPage />} />
//         {/* <Route path="/login" element={<LoginPage onLogin={handleLogin} />} /> */}
//         <Route path="/register" element={<RegisterPage />} />

//         {/* 🔐 Protected Chat Page */}
//         <Route
//           path="/chat"
//           element={
//             isLoggedIn ? (
//               <div className="flex h-screen w-screen">
//                 <Sidebar
//                   conversations={conversationsData}
//                   onSelectConversation={handleSelectConversation}
//                   onNewChat={handleNewChat}
//                   onFileUploaded={handleFileUploaded}
//                   onOpenDbModal={() => setIsDbModalOpen(true)}
//                   activeSource={activeSource}
//                   setActiveSource={setActiveSource}
//                   onFileUploadSuccess={(fileName) => handleFileUploaded({ filename: fileName })}
//                   onFileUploadError={handleFileUploadError}
//                 />
//                 <ChatPage
//                   activeConversationId={activeConversationId}
//                   conversationsData={conversationsData}
//                   setConversationsData={setConversationsData}
//                   onUpdateConversationLabel={handleUpdateConversationLabel}
//                   uploadedFilename={uploadedFilename}
//                   activeSource={activeSource}
//                   setActiveSource={setActiveSource}
//                   connectedDbDetails={connectedDbDetails}
//                 />
//                 <DatabaseConnectModal
//                   isOpen={isDbModalOpen}
//                   onClose={() => setIsDbModalOpen(false)}
//                   onConnect={handleDbConnect}
//                 />
//               </div>
//             ) : (
//               <Navigate to="/" replace />
//               // <Navigate to="/" replace />
//             )
//           }
//         />

//         {/* Default fallback → Landing Page */}
//         {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </Router>
//   );
// }


// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import './index.css';
// import Sidebar from "./components/Sidebar";
// import ChatPage from "./components/Chatpage";
// import DatabaseConnectModal from "./components/DatabaseConnectModal";
// import { Toaster, toast } from 'react-hot-toast';
// import LoginPage from "./components/Loginpage";
// import MainPage from "./components/Mainpage";
// import RegisterPage from "./components/RegisterPage";

// // const API_URL = "https://conv.prowesstics.space";
// const API_URL =
//   import.meta.env.VITE_API_URL

// export default function App() {
//   // --- LOGIN STATE ---
//   const [isLoggedIn, setIsLoggedIn] = useState(false); // always false on load

//   // Force logout on page refresh
//   useEffect(() => {
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("refresh_token");
//     localStorage.removeItem("user");
//     setIsLoggedIn(false);
//   }, []);

//   const handleLogin = () => setIsLoggedIn(true);

//   const handleLogout = async () => {
//     try {
//       const refresh_token = localStorage.getItem("refresh_token");

//       // Call logout API to blacklist token
//       await fetch(`${API_URL}/api/logout/`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${localStorage.getItem("access_token")}`
//         },
//         body: JSON.stringify({ refresh_token })
//       });

//       toast.success("Logged out successfully!");
//     } catch (err) {
//       console.error("Logout error:", err);
//       toast.error("Logout failed. Try again.");
//     } finally {
//       // Clear all tokens
//       localStorage.removeItem("access_token");
//       localStorage.removeItem("refresh_token");
//       localStorage.removeItem("user");
//       setIsLoggedIn(false);
//     }
//   };

//   // --- Conversation State ---
//   const [conversationsData, setConversationsData] = useState(() => {
//     const initialConvId = "conv-" + Date.now();
//     return [
//       {
//         id: initialConvId,
//         label: "New Conversation",
//         date: new Date().toLocaleString(),
//         messages: [
//           {
//             role: "assistant",
//             content: "Hello! How can I assist you today?",
//             timestamp: Date.now(),
//             initial: true
//           }
//         ],
//         selected: true,
//       },
//     ];
//   });

//   const [activeConversationId, setActiveConversationId] = useState(conversationsData[0].id);
//   const [uploadedFilename, setUploadedFilename] = useState("");
//   const [isDbModalOpen, setIsDbModalOpen] = useState(false);
//   const [connectedDbDetails, setConnectedDbDetails] = useState(null);
//   const [activeSource, setActiveSource] = useState("none");

//   // // Auto DB connect
//   // useEffect(() => {
//   //   async function autoConnectDb() {
//   //     try {
//   //       const resp = await fetch("http://localhost:9000/api/connect_database/", {
//   //         method: "POST",
//   //         headers: { "Content-Type": "application/json" },
//   //         body: JSON.stringify({ user_id: "static_user" })
//   //       });
//   //       const data = await resp.json();
//   //       if (resp.ok) {
//   //         setActiveSource("database");
//   //         setConnectedDbDetails({ session_id: data.session_id });
//   //         sessionStorage.setItem("db_session_id", data.session_id);
//   //       }
//   //     } catch (err) {
//   //       console.error("💥 Auto DB connect error:", err);
//   //     }
//   //   }
//   //   if (isLoggedIn) {
//   //     autoConnectDb();
//   //   }
//   // }, [isLoggedIn]);


//   useEffect(() => {
//   async function autoConnectDb() {
//     try {
//       const user = JSON.parse(localStorage.getItem("user"));
//       const userId = user?.id || "guest_user";

//       const resp = await fetch(`${API_URL}/api/connect_database/`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ user_id: userId })
//       });

//       const data = await resp.json();
//       if (resp.ok) {
//         setActiveSource("database");
//         setConnectedDbDetails({ session_id: data.session_id });
//         sessionStorage.setItem("db_session_id", data.session_id);
//       }
//     } catch (err) {
//       console.error("💥 Auto DB connect error:", err);
//     }
//   }

//   if (isLoggedIn) {
//     autoConnectDb();
//   }
// }, [isLoggedIn]);


//   // Chat handlers
//   const handleSelectConversation = (id) => setActiveConversationId(id);

//   const handleNewChat = () => {
//     const newId = "conv-" + Date.now();
//     const newConversation = {
//       id: newId,
//       label: "New Conversation",
//       date: new Date().toLocaleString(),
//       messages: [
//         {
//           role: "assistant",
//           content: "Hello! How can I assist you in this new chat?",
//           timestamp: Date.now(),
//           initial: true
//         }
//       ],
//       selected: true,
//     };
//     setConversationsData(prevConversations => [
//       newConversation,
//       ...prevConversations.map(conv => ({ ...conv, selected: false }))
//     ]);
//     setActiveConversationId(newId);
//     setUploadedFilename("");
//     setActiveSource("none");
//     setConnectedDbDetails(null);
//     toast.dismiss('uploading-file');
//     toast.dismiss('db-connection');
//   };

//   const handleUpdateConversationLabel = (id, newLabel) => {
//     setConversationsData(prev =>
//       prev.map(conv => conv.id === id ? { ...conv, label: newLabel } : conv)
//     );
//   };

//   const handleFileUploaded = (data) => {
//     const sessionId = sessionStorage.getItem("session_id");
//     if (data?.message?.includes("PDF uploaded and indexed")) {
//       setUploadedFilename(sessionId + "_pdf");
//       setActiveSource("pdf");
//       setConnectedDbDetails(null);
//     } else if (data.filename) {
//       setUploadedFilename(data.filename);
//       setActiveSource("file");
//       setConnectedDbDetails(null);
//     }
//   };

//   const handleFileUploadError = () => {
//     setActiveSource("none");
//     setConnectedDbDetails(null);
//   };

//   const handleDbConnect = (details) => {
//     setConnectedDbDetails(details);
//     setActiveSource("database");
//   };

//   return (
//     <Router>
//       <Toaster position="top-center" reverseOrder={false} />
//       <Routes>
//         {/* Public Pages */}
//         <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
//         <Route path="/main" element={<MainPage />} />
//         <Route path="/register" element={<RegisterPage />} />

//         {/* Protected Chat Page */}
//         <Route
//           path="/chat"
//           element={
//             isLoggedIn ? (
//               <div className="flex h-screen w-screen">
//                 {/* <Sidebar
//                   conversations={conversationsData}
//                   onSelectConversation={handleSelectConversation}
//                   onNewChat={handleNewChat}
//                   onFileUploaded={handleFileUploaded}
//                   onOpenDbModal={() => setIsDbModalOpen(true)}
//                   activeSource={activeSource}
//                   setActiveSource={setActiveSource}
//                   onFileUploadSuccess={(fileName) => handleFileUploaded({ filename: fileName })}
//                   onFileUploadError={handleFileUploadError}
//                   onLogout={handleLogout}
//                 /> */}
//                 <ChatPage
//                   activeConversationId={activeConversationId}
//                   conversationsData={conversationsData}
//                   setConversationsData={setConversationsData}
//                   onUpdateConversationLabel={handleUpdateConversationLabel}
//                   uploadedFilename={uploadedFilename}
//                   activeSource={activeSource}
//                   setActiveSource={setActiveSource}
//                   connectedDbDetails={connectedDbDetails}
//                 />
//                 <DatabaseConnectModal
//                   isOpen={isDbModalOpen}
//                   onClose={() => setIsDbModalOpen(false)}
//                   onConnect={handleDbConnect}
//                 />
//               </div>
//             ) : (
//               <Navigate to="/" replace />
//             )
//           }
//         />

//         {/* Default fallback */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </Router>
//   );
// }
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import './index.css';
import Sidebar from "./components/Sidebar";
import ChatPage from "./components/Chatpage";
import DatabaseConnectModal from "./components/DatabaseConnectModal";
import { Toaster, toast } from 'react-hot-toast';
import LoginPage from "./components/Loginpage";
import MainPage from "./components/Mainpage";
import RegisterPage from "./components/RegisterPage";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  // --- LOGIN STATE ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Force logout on page refresh
  useEffect(() => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
  }, []);

  const handleLogin = () => setIsLoggedIn(true);

  const handleLogout = async () => {
    try {
      const refresh_token = localStorage.getItem("refresh_token");

      await fetch(`${API_URL}/api/logout/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`
        },
        body: JSON.stringify({ refresh_token })
      });

      toast.success("Logged out successfully!");
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("Logout failed. Try again.");
    } finally {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
      sessionStorage.removeItem("db_session_id"); // ✅ Clear session
      setIsLoggedIn(false);
    }
  };

  // --- Conversation State ---
  const [conversationsData, setConversationsData] = useState(() => {
    const initialConvId = "conv-" + Date.now();
    return [
      {
        id: initialConvId,
        label: "New Conversation",
        date: new Date().toLocaleString(),
        messages: [
          {
            role: "assistant",
            content: "Hello! How can I assist you today?",
            timestamp: Date.now(),
            initial: true
          }
        ],
        selected: true,
      },
    ];
  });

  const [activeConversationId, setActiveConversationId] = useState(conversationsData[0].id);
  const [uploadedFilename, setUploadedFilename] = useState("");
  const [isDbModalOpen, setIsDbModalOpen] = useState(false);
  const [connectedDbDetails, setConnectedDbDetails] = useState(null);
  const [activeSource, setActiveSource] = useState("none");

  // ✅ FIXED: Auto DB connect with proper session storage
  useEffect(() => {
    async function autoConnectDb() {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const userId = user?.id || "guest_user";

        console.log("🔄 Auto-connecting to database with static config...");

        const resp = await fetch(`${API_URL}/api/connect_database/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            user_id: userId,
            use_static: true,
            force_refresh: true
          })
        });

        const data = await resp.json();
        
        if (resp.ok) {
          // ✅ CRITICAL: Store session_id IMMEDIATELY
          const sessionId = data.session_id;
          sessionStorage.setItem("db_session_id", sessionId);
          
          console.log("✅ Auto-connected to database");
          console.log("   Session ID:", sessionId);
          console.log("   Tables:", data.table_count);
          console.log("   Storage:", data.storage);
          
          setActiveSource("database");
          setConnectedDbDetails({ 
            session_id: sessionId,
            table_count: data.table_count,
            tables: data.tables,
            connection_type: data.connection_type
          });
          
          toast.success(`Connected to database (${data.table_count} tables)`, {
            duration: 2000,
            icon: '🗄️'
          });
        } else {
          console.error("❌ Auto-connect failed:", data.error);
          toast.error(`Auto-connect failed: ${data.error}`, {
            duration: 3000
          });
        }
      } catch (err) {
        console.error("💥 Auto DB connect error:", err);
        toast.error("Failed to auto-connect to database", {
          duration: 3000
        });
      }
    }

    if (isLoggedIn) {
      autoConnectDb();
    }
  }, [isLoggedIn]);

  // Chat handlers
  const handleSelectConversation = (id) => setActiveConversationId(id);

  const handleNewChat = () => {
    const newId = "conv-" + Date.now();
    const newConversation = {
      id: newId,
      label: "New Conversation",
      date: new Date().toLocaleString(),
      messages: [
        {
          role: "assistant",
          content: "Hello! How can I assist you in this new chat?",
          timestamp: Date.now(),
          initial: true
        }
      ],
      selected: true,
    };
    setConversationsData(prevConversations => [
      newConversation,
      ...prevConversations.map(conv => ({ ...conv, selected: false }))
    ]);
    setActiveConversationId(newId);
    setUploadedFilename("");
    toast.dismiss('uploading-file');
  };

  const handleUpdateConversationLabel = (id, newLabel) => {
    setConversationsData(prev =>
      prev.map(conv => conv.id === id ? { ...conv, label: newLabel } : conv)
    );
  };

  const handleFileUploaded = (data) => {
    const sessionId = sessionStorage.getItem("session_id");
    if (data?.message?.includes("PDF uploaded and indexed")) {
      setUploadedFilename(sessionId + "_pdf");
      setActiveSource("pdf");
      setConnectedDbDetails(null);
    } else if (data.filename) {
      setUploadedFilename(data.filename);
      setActiveSource("file");
      setConnectedDbDetails(null);
    }
  };

  const handleFileUploadError = () => {
    setActiveSource("none");
    setConnectedDbDetails(null);
  };

  const handleDbConnect = (details) => {
    console.log("✅ Manual DB connection:", details);
    // ✅ Store session_id from manual connection too
    if (details.session_id) {
      sessionStorage.setItem("db_session_id", details.session_id);
    }
    setConnectedDbDetails(details);
    setActiveSource("database");
  };

  return (
    <Router>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/main" element={<MainPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/chat"
          element={
            isLoggedIn ? (
              <div className="flex h-screen w-screen">
                <ChatPage
                  activeConversationId={activeConversationId}
                  conversationsData={conversationsData}
                  setConversationsData={setConversationsData}
                  onUpdateConversationLabel={handleUpdateConversationLabel}
                  uploadedFilename={uploadedFilename}
                  activeSource={activeSource}
                  setActiveSource={setActiveSource}
                  connectedDbDetails={connectedDbDetails}
                />
                <DatabaseConnectModal
                  isOpen={isDbModalOpen}
                  onClose={() => setIsDbModalOpen(false)}
                  onConnect={handleDbConnect}
                />
              </div>
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}


// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import './index.css';
// import Sidebar from "./components/Sidebar";
// import ChatPage from "./components/Chatpage";
// import DatabaseConnectModal from "./components/DatabaseConnectModal";
// import { Toaster, toast } from 'react-hot-toast';
// import LoginPage from "./components/Loginpage";
// import MainPage from "./components/Mainpage";
// import RegisterPage from "./components/RegisterPage";

// const API_URL = import.meta.env.VITE_API_URL;

// export default function App() {
//   // --- LOGIN STATE ---
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Force logout on page refresh
//   useEffect(() => {
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("refresh_token");
//     localStorage.removeItem("user");
//     setIsLoggedIn(false);
//   }, []);

//   const handleLogin = () => setIsLoggedIn(true);

//   const handleLogout = async () => {
//     try {
//       const refresh_token = localStorage.getItem("refresh_token");

//       await fetch(`${API_URL}/api/logout/`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${localStorage.getItem("access_token")}`
//         },
//         body: JSON.stringify({ refresh_token })
//       });

//       toast.success("Logged out successfully!");
//     } catch (err) {
//       console.error("Logout error:", err);
//       toast.error("Logout failed. Try again.");
//     } finally {
//       localStorage.removeItem("access_token");
//       localStorage.removeItem("refresh_token");
//       localStorage.removeItem("user");
//       setIsLoggedIn(false);
//     }
//   };

//   // --- Conversation State ---
//   const [conversationsData, setConversationsData] = useState(() => {
//     const initialConvId = "conv-" + Date.now();
//     return [
//       {
//         id: initialConvId,
//         label: "New Conversation",
//         date: new Date().toLocaleString(),
//         messages: [
//           {
//             role: "assistant",
//             content: "Hello! How can I assist you today?",
//             timestamp: Date.now(),
//             initial: true
//           }
//         ],
//         selected: true,
//       },
//     ];
//   });

//   const [activeConversationId, setActiveConversationId] = useState(conversationsData[0].id);
//   const [uploadedFilename, setUploadedFilename] = useState("");
//   const [isDbModalOpen, setIsDbModalOpen] = useState(false);
//   const [connectedDbDetails, setConnectedDbDetails] = useState(null);
//   const [activeSource, setActiveSource] = useState("none");

//   // ✅ FIX: Auto DB connect with use_static flag
//   useEffect(() => {
//     async function autoConnectDb() {
//       try {
//         const user = JSON.parse(localStorage.getItem("user"));
//         const userId = user?.id || "guest_user";

//         console.log("🔄 Auto-connecting to database with static config...");

//         // ✅ FIX: Send use_static flag to use backend's STATIC_DB
//         const resp = await fetch(`${API_URL}/api/connect_database/`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ 
//             user_id: userId,
//             use_static: true,  // ✅ This tells backend to use settings.STATIC_DB
//             force_refresh: true
//           })
//         });

//         const data = await resp.json();
        
//         if (resp.ok) {
//             console.log("✅ Auto-connected to database:", data.session_id);
//             setActiveSource("database");
//             setConnectedDbDetails({ 
//               session_id: data.session_id,
//               table_count: data.table_count,
//               tables: data.tables,
//               connection_type: data.connection_type,
//               // ✅ ADD: Store full credentials for later use
//               host: data.database_info?.host,
//               port: data.database_info?.port,
//               database: data.database_info?.database,
//               user: data.database_info?.user,
//               password: data.database_info?.password // ⚠️ Security concern!
//             });
 
//           sessionStorage.setItem("db_session_id", data.session_id);
          
//           toast.success(`Connected to database (${data.table_count} tables)`, {
//             duration: 2000,
//             icon: '🗄️'
//           });
//         } else {
//           console.error("❌ Auto-connect failed:", data.error);
//           toast.error(`Auto-connect failed: ${data.error}`, {
//             duration: 3000
//           });
//         }
//       } catch (err) {
//         console.error("💥 Auto DB connect error:", err);
//         toast.error("Failed to auto-connect to database", {
//           duration: 3000
//         });
//       }
//     }

//     if (isLoggedIn) {
//       autoConnectDb();
//     }
//   }, [isLoggedIn]);

//   // Chat handlers
//   const handleSelectConversation = (id) => setActiveConversationId(id);

//   const handleNewChat = () => {
//     const newId = "conv-" + Date.now();
//     const newConversation = {
//       id: newId,
//       label: "New Conversation",
//       date: new Date().toLocaleString(),
//       messages: [
//         {
//           role: "assistant",
//           content: "Hello! How can I assist you in this new chat?",
//           timestamp: Date.now(),
//           initial: true
//         }
//       ],
//       selected: true,
//     };
//     setConversationsData(prevConversations => [
//       newConversation,
//       ...prevConversations.map(conv => ({ ...conv, selected: false }))
//     ]);
//     setActiveConversationId(newId);
//     setUploadedFilename("");
//     // ✅ Don't reset database connection on new chat
//     // setActiveSource("none");
//     // setConnectedDbDetails(null);
//     toast.dismiss('uploading-file');
//   };

//   const handleUpdateConversationLabel = (id, newLabel) => {
//     setConversationsData(prev =>
//       prev.map(conv => conv.id === id ? { ...conv, label: newLabel } : conv)
//     );
//   };

//   const handleFileUploaded = (data) => {
//     const sessionId = sessionStorage.getItem("session_id");
//     if (data?.message?.includes("PDF uploaded and indexed")) {
//       setUploadedFilename(sessionId + "_pdf");
//       setActiveSource("pdf");
//       setConnectedDbDetails(null);
//     } else if (data.filename) {
//       setUploadedFilename(data.filename);
//       setActiveSource("file");
//       setConnectedDbDetails(null);
//     }
//   };

//   const handleFileUploadError = () => {
//     setActiveSource("none");
//     setConnectedDbDetails(null);
//   };

//   const handleDbConnect = (details) => {
//     console.log("✅ Manual DB connection:", details);
//     setConnectedDbDetails(details);
//     setActiveSource("database");
//   };

//   return (
//     <Router>
//       <Toaster position="top-center" reverseOrder={false} />
//       <Routes>
//         {/* Public Pages */}
//         <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
//         <Route path="/main" element={<MainPage />} />
//         <Route path="/register" element={<RegisterPage />} />

//         {/* Protected Chat Page */}
//         <Route
//           path="/chat"
//           element={
//             isLoggedIn ? (
//               <div className="flex h-screen w-screen">
//                 {/* Uncomment Sidebar when needed */}
//                 {/* <Sidebar
//                   conversations={conversationsData}
//                   onSelectConversation={handleSelectConversation}
//                   onNewChat={handleNewChat}
//                   onFileUploaded={handleFileUploaded}
//                   onOpenDbModal={() => setIsDbModalOpen(true)}
//                   activeSource={activeSource}
//                   setActiveSource={setActiveSource}
//                   onFileUploadSuccess={(fileName) => handleFileUploaded({ filename: fileName })}
//                   onFileUploadError={handleFileUploadError}
//                   onLogout={handleLogout}
//                 /> */}
//                 <ChatPage
//                   activeConversationId={activeConversationId}
//                   conversationsData={conversationsData}
//                   setConversationsData={setConversationsData}
//                   onUpdateConversationLabel={handleUpdateConversationLabel}
//                   uploadedFilename={uploadedFilename}
//                   activeSource={activeSource}
//                   setActiveSource={setActiveSource}
//                   connectedDbDetails={connectedDbDetails}
//                 />
//                 <DatabaseConnectModal
//                   isOpen={isDbModalOpen}
//                   onClose={() => setIsDbModalOpen(false)}
//                   onConnect={handleDbConnect}
//                 />
//               </div>
//             ) : (
//               <Navigate to="/" replace />
//             )
//           }
//         />

//         {/* Default fallback */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </Router>
//   );
// }