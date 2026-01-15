// churn given 266
// import React, { useState } from "react";
// import { FaPlus, FaUpload, FaDatabase, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
// import toast from 'react-hot-toast';


// export default function Sidebar({
//   conversations,
//   onSelectConversation,
//   onNewChat,
//   onOpenDbModal,
//   activeSource,
//   onFileUploaded
// }) {
//   const [uploading, setUploading] = useState(false);
//   const [file, setFile] = useState(null);

//   const handleFileUpload = async (event) => {
//     const uploadedFile = event.target.files[0];
//     if (!uploadedFile) return;

//     setFile(uploadedFile);
//     setUploading(true);

//     // ✅ Show toast loader
//     const toastId = toast.loading(
//       <div className="flex items-center">
//         <div className="w-4 h-4 rounded-full bg-red-400 animate-bounce" style={{ animationDelay: '0s', animationDuration: '1.5s' }}></div>
//         <div className="w-4 h-4 rounded-full bg-green-400 animate-bounce ml-1" style={{ animationDelay: '0.1s', animationDuration: '1.5s' }}></div>
//         <div className="w-4 h-4 rounded-full bg-blue-400 animate-bounce ml-1" style={{ animationDelay: '0.2s', animationDuration: '1.5s' }}></div>
//         <div className="w-4 h-4 rounded-full bg-yellow-400 animate-bounce ml-1" style={{ animationDelay: '0.3s', animationDuration: '1.5s' }}></div>
//         <span className="ml-3">Uploading...</span>
//       </div>,
//       {
//         id: 'uploading-file',
//         // duration: 30000,
//         position: 'top-center',
//         icon: null,
//       }
//     );

//     const formData = new FormData();
//     formData.append("file", uploadedFile);

//     try {
//       const response = await fetch("https://conv.prowesstics.space/api/upload/", {
//         method: "POST",
//         body: formData
//       });

//       const data = await response.json();
//       if (response.ok) {
//         localStorage.setItem("excel_session_id", data.session_id); 
//         console.log("sessionID", data.session_id);
//         toast.dismiss(toastId);
//         toast.custom(() => (
//   <div className="flex items-center px-4 py-3 bg-white rounded-md shadow-md border border-gray-200">
//     <FaCheckCircle className="text-green-500 mr-2" />
//     <div className="text-sm text-gray-800 font-medium">File uploaded successfully!</div>
//   </div>
// ), {
//   id: toastId,
//   duration: 4000,
//   position: "top-center"
// });

//         // toast.success(` File uploaded successfully!`, { id: toastId });
//         if (onFileUploaded) {
//           onFileUploaded(data);
//         }
//       } else {
//         toast.error(`Upload failed`, { id: toastId });
//       }
//     } catch (error) {
//       console.error("Upload error:", error);
//       toast.error("Failed to connect to backend.", { id: toastId });
//     }

//     setUploading(false);
//     setFile(null);
//     event.target.value = null; // ✅ Allow re-selecting same file
//   };

//   const getSourceStatusIcon = (sourceType) => {
//     if (activeSource === sourceType) {
//       return <FaCheckCircle className="text-green-400" />;
//     }
//     return null;
//   };

//   return (
//     <div className="w-72 bg-gradient-to-b from-blue-600 to-cyan-500 text-white flex flex-col justify-between p-4 shadow-lg">
//       <div>
//         <div className="mb-6">
//           <h1 className="text-3xl font-bold">Prowesstics AI Analytics</h1>
//           <h4 className="">Connect your database and start chatting with your data.</h4>
//         </div>

//         {/* New Chat Option */}
//         <button
//           onClick={onNewChat}
//           className="flex items-center gap-2 mb-4 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center transition-colors duration-200"
//         >
//           <FaPlus size={16} /> New Chat
//         </button>

//         {/* Upload File Option */}
//         <div className={`mb-4 ${activeSource === 'file' ? 'bg-white/20 border border-yellow-200 rounded-md' : ''}`}>
//           <label htmlFor="file-upload" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center cursor-pointer transition-colors duration-200">
//             <FaUpload size={16} /> Upload File {getSourceStatusIcon('file')}
//           </label>
//           <input
//             id="file-upload"
//             type="file"
//             accept=".csv, .xlsx, .xls, .tsv, .xlsb"
//             onChange={handleFileUpload}
//             className="hidden"
//           />
//           {file && !uploading && (
//             <p className="text-xs mt-1 text-center truncate italic">Selected: {file.name}</p>
//           )}
//         </div>

//         {/* Connect to Database Option */}
//         <button
//           onClick={onOpenDbModal}
//           className={`flex items-center gap-2 mb-6 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center transition-colors duration-200 ${activeSource === 'database' ? 'bg-white/20 border border-yellow-200 rounded-md' : ''}`}
//         >
//           <FaDatabase size={16} /> Connect to Database {getSourceStatusIcon('database')}
//         </button>

//         {/* Dynamic Recent Chats */}
//         <div className="flex flex-col gap-2 overflow-y-auto pr-2" style={{ maxHeight: 'calc(100vh - 320px)' }}>
//           {conversations.map((conv) => (
//             <div
//               key={conv.id}
//               className={`rounded-md px-3 py-2 text-sm cursor-pointer transition-colors duration-200 ${
//                 conv.selected ? "bg-yellow-200 text-black font-medium shadow-md" : "bg-white/10 hover:bg-white/20"
//               }`}
//               onClick={() => onSelectConversation(conv.id)}
//             >
//               <div>{conv.label}</div>
//               <div className="text-xs opacity-80">
//                 {conv.messages && conv.messages.length > 0 ? `${conv.messages.length} messages, ` : ""}
//                 {conv.date}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="flex items-center justify-between text-xs mt-4"></div>
//     </div>
//   );
// }
// churn given 266



// import React, { useState } from "react";
// import { FaPlus, FaUpload, FaDatabase, FaCheckCircle } from "react-icons/fa";
// import toast from 'react-hot-toast';

// export default function Sidebar({
//   conversations,
//   onSelectConversation,
//   onNewChat,
//   onOpenDbModal,
//   activeSource,
//   onFileUploaded,
//   setActiveSource,
//   uploadedFilename
// }) {
//   const [uploading, setUploading] = useState(false);
//   const [file, setFile] = useState(null);

//   const handleFileUpload = async (event) => {
//     const uploadedFile = event.target.files[0];
//     if (!uploadedFile) return;

//     setFile(uploadedFile);
//     setUploading(true);

//     const toastId = toast.loading(
//       <div className="flex items-center">
//         <div className="w-4 h-4 rounded-full bg-red-400 animate-bounce" style={{ animationDelay: '0s', animationDuration: '1.5s' }}></div>
//         <div className="w-4 h-4 rounded-full bg-green-400 animate-bounce ml-1" style={{ animationDelay: '0.1s', animationDuration: '1.5s' }}></div>
//         <div className="w-4 h-4 rounded-full bg-blue-400 animate-bounce ml-1" style={{ animationDelay: '0.2s', animationDuration: '1.5s' }}></div>
//         <div className="w-4 h-4 rounded-full bg-yellow-400 animate-bounce ml-1" style={{ animationDelay: '0.3s', animationDuration: '1.5s' }}></div>
//         <span className="ml-3">Uploading...</span>
//       </div>,
//       {
//         id: 'uploading-file',
//         position: 'top-center',
//         icon: null,
//       }
//     );

//     const formData = new FormData();
//     formData.append("file", uploadedFile);
//     formData.append("session_id", sessionStorage.getItem("session_id"));

//     try {
//       const response = await fetch("http://localhost:9000/upload/", {
//         method: "POST",
//         body: formData
//       });

//       const data = await response.json();
//       if (response.ok) {
//         localStorage.setItem("excel_session_id", data.session_id);
//         toast.dismiss(toastId);
//         toast.custom(() => (
//           <div className="flex items-center px-4 py-3 bg-white rounded-md shadow-md border border-gray-200">
//             <FaCheckCircle className="text-green-500 mr-2" />
//             <div className="text-sm text-gray-800 font-medium">File uploaded successfully!</div>
//           </div>
//         ), {
//           id: toastId,
//           duration: 4000,
//           position: "top-center"
//         });
//         if (onFileUploaded) onFileUploaded(data);
//         setActiveSource('file');
//       } else {
//         toast.error(`Upload failed`, { id: toastId });
//       }
//     } catch (error) {
//       console.error("Upload error:", error);
//       toast.error("Failed to connect to backend.", { id: toastId });
//     }

//     setUploading(false);
//     setFile(null);
//     event.target.value = null;
//   };

//   const handlePdfUpload = async (event) => {
//     const uploadedPdf = event.target.files[0];
//     if (!uploadedPdf) return;

//     setUploading(true);

//     const toastId = toast.loading(
//       <div className="flex items-center">
//         <div className="w-4 h-4 rounded-full bg-purple-400 animate-bounce"></div>
//         <div className="w-4 h-4 rounded-full bg-pink-400 animate-bounce ml-1"></div>
//         <div className="w-4 h-4 rounded-full bg-indigo-400 animate-bounce ml-1"></div>
//         <span className="ml-3">Uploading PDF...</span>
//       </div>,
//       {
//         id: 'uploading-pdf',
//         position: 'top-center',
//         icon: null,
//       }
//     );

//     const formData = new FormData();
//     formData.append("file", uploadedPdf);
//     formData.append("session_id", sessionStorage.getItem("session_id"));

//     try {
//       const response = await fetch("http://localhost:9000/api/upload_pdf/", {
//         method: "POST",
//         body: formData
//       });

//       const data = await response.json();
//       if (response.ok) {
//         toast.dismiss(toastId);
//         toast.success("PDF uploaded successfully!", { id: toastId });
//         if (onFileUploaded) onFileUploaded(data);
//         setActiveSource('pdf');
//       } else {
//         toast.error(`PDF upload failed`, { id: toastId });
//       }
//     } catch (error) {
//       console.error("PDF upload error:", error);
//       // toast.error("Failed to connect to backend.", { id: toastId });
//     }

//     setUploading(false);
//     event.target.value = null;
//   };

//   const getSourceStatusIcon = (sourceType) => {
//     return activeSource === sourceType ? <FaCheckCircle className="text-green-400" /> : null;
//   };

//   return (
//     <div className="w-72 bg-gradient-to-b from-blue-600 to-cyan-500 text-white flex flex-col justify-between p-4 shadow-lg">
//       <div>
//         <div className="mb-6">
//           <h1 className="text-3xl font-bold">Prowesstics AI Analytics</h1>
//           <h4 className="">Connect your database and start chatting with your data.</h4>
//         </div>

//         <button
//           onClick={onNewChat}
//           className="flex items-center gap-2 mb-4 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center transition-colors duration-200"
//         >
//           <FaPlus size={16} /> New Chat
//         </button>

//         <div className={`mb-4 ${activeSource === 'file' ? 'bg-white/20 border border-yellow-200 rounded-md' : ''}`}>
//           <label htmlFor="file-upload" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center cursor-pointer transition-colors duration-200">
//             <FaUpload size={16} /> Upload File {getSourceStatusIcon('file')}
//           </label>
//           <input
//             id="file-upload"
//             type="file"
//             accept=".csv, .xlsx, .xls, .tsv, .xlsb"
//             onChange={handleFileUpload}
//             className="hidden"
//           />
//           {file && !uploading && (
//             <p className="text-xs mt-1 text-center truncate italic">Selected: {file.name}</p>
//           )}
//         </div>

//         <div className={`mb-4 ${activeSource === 'pdf' ? 'bg-white/20 border border-yellow-200 rounded-md' : ''}`}>
//           <label htmlFor="pdf-upload" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center cursor-pointer transition-colors duration-200">
//             <FaUpload size={16} /> Upload PDF {getSourceStatusIcon('pdf')}
//           </label>
//           <input
//             id="pdf-upload"
//             type="file"
//             accept=".pdf"
//             onChange={handlePdfUpload}
//             className="hidden"
//           />
//           {file && !uploading && (
//             <p className="text-xs mt-1 text-center truncate italic">Selected: {file.name}</p>
//           )}
//         </div>

//         <button
//           onClick={onOpenDbModal}
//           className={`flex items-center gap-2 mb-6 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center transition-colors duration-200 ${activeSource === 'database' ? 'bg-white/20 border border-yellow-200 rounded-md' : ''}`}
//         >
//           <FaDatabase size={16} /> Connect to Database {getSourceStatusIcon('database')}
//         </button>

//         <div className="flex flex-col gap-2 overflow-y-auto pr-2" style={{ maxHeight: 'calc(100vh - 320px)' }}>
//           {conversations.map((conv) => (
//             <div
//               key={conv.id}
//               className={`rounded-md px-3 py-2 text-sm cursor-pointer transition-colors duration-200 ${
//                 conv.selected ? "bg-yellow-200 text-black font-medium shadow-md" : "bg-white/10 hover:bg-white/20"
//               }`}
//               onClick={() => onSelectConversation(conv.id)}
//             >
//               <div>{conv.label}</div>
//               <div className="text-xs opacity-80">
//                 {conv.messages && conv.messages.length > 0 ? `${conv.messages.length} messages, ` : ""}
//                 {conv.date}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="flex items-center justify-between text-xs mt-4"></div>
//     </div>
//   );
// }








import React, { useState } from "react";
import { FaPlus, FaUpload, FaDatabase, FaCheckCircle } from "react-icons/fa";
import toast from 'react-hot-toast';
import logoImage from "../assets/prowesstics-logo.png";

export default function Sidebar({
  conversations,
  onSelectConversation,
  onNewChat,
  onOpenDbModal,
  activeSource,
  onFileUploaded,
  setActiveSource,
  uploadedFilename
}) {
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState(null);

  // const API_URL = "https://conv.prowesstics.space";
  // const API_URL = 'http://localhost:8000';
  const API_URL =
  import.meta.env.VITE_API_URL

  const handleFileUpload = async (event) => {
    const uploadedFile = event.target.files[0];
    if (!uploadedFile) return;

    setFile(uploadedFile);
    setUploading(true);

    const toastId = toast.loading(
      <div className="flex items-center">
        <div className="w-4 h-4 rounded-full bg-red-400 animate-bounce" style={{ animationDelay: '0s', animationDuration: '1.5s' }}></div>
        <div className="w-4 h-4 rounded-full bg-green-400 animate-bounce ml-1" style={{ animationDelay: '0.1s', animationDuration: '1.5s' }}></div>
        <div className="w-4 h-4 rounded-full bg-blue-400 animate-bounce ml-1" style={{ animationDelay: '0.2s', animationDuration: '1.5s' }}></div>
        <div className="w-4 h-4 rounded-full bg-yellow-400 animate-bounce ml-1" style={{ animationDelay: '0.3s', animationDuration: '1.5s' }}></div>
        <span className="ml-3">Uploading...</span>
      </div>,
      { id: 'uploading-file', position: 'top-center', icon: null }
    );

    const formData = new FormData();
    formData.append("file", uploadedFile);
    formData.append("session_id", sessionStorage.getItem("session_id"));

    try {

      const response = await fetch(`${API_URL}/api/upload/`, {method: "POST",
        body: formData
      });

      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("excel_session_id", data.session_id);
        toast.dismiss(toastId);
        toast.success("File uploaded successfully!", { id: toastId, duration: 4000, position: "top-center" });
        if (onFileUploaded) onFileUploaded(data);
        setActiveSource('file');
      } else {
        toast.error(`Upload failed`, { id: toastId });
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to connect to backend.", { id: toastId });
    }

    setUploading(false);
    setFile(null);
    event.target.value = null;
  };

  const handlePdfUpload = async (event) => {
    const uploadedPdf = event.target.files[0];
    if (!uploadedPdf) return;

    setUploading(true);

    const toastId = toast.loading(
      <div className="flex items-center">
        <div className="w-4 h-4 rounded-full bg-purple-400 animate-bounce"></div>
        <div className="w-4 h-4 rounded-full bg-pink-400 animate-bounce ml-1"></div>
        <div className="w-4 h-4 rounded-full bg-indigo-400 animate-bounce ml-1"></div>
        <span className="ml-3">Uploading PDF...</span>
      </div>,
      { id: 'uploading-pdf', position: 'top-center', icon: null }
    );

    const formData = new FormData();
    formData.append("file", uploadedPdf);
    formData.append("session_id", sessionStorage.getItem("session_id"));

    try {
      const response = await fetch(`${API_URL}//api/upload_pdf/`, {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      if (response.ok) {
        toast.dismiss(toastId);
        toast.success("PDF uploaded successfully!",  { id: toastId, duration: 4000, position: "top-center" });
        if (onFileUploaded) onFileUploaded(data);
        setActiveSource('pdf');
      } else {
        toast.error(`PDF upload failed`, { id: toastId });
      }
    } catch (error) {
      console.error("PDF upload error:", error);
      toast.error("Failed to connect to backend.", { id: toastId });
    }

    setUploading(false);
    event.target.value = null;
  };

  const getSourceStatusIcon = (sourceType) => {
    return activeSource === sourceType ? <FaCheckCircle className="text-green-400" /> : null;
  };

  return (
  <div
    className="relative w-72 text-white flex flex-col justify-between p-4 shadow-lg overflow-hidden bg-cover bg-center"
    style={{
      backgroundImage: `url('/bg44.png')`, // place bg44.png inside /public
    }}
  >
    {/* 🔥 Video background for sidebar */}
    {/* <video
      autoPlay
      muted
      loop
      playsInline
      className="fixed top-0 left-0 w-full h-full object-cover z-[-1]"
    >
      <source
        src="/videos/vecteezy_circuit-data-neural-network-ai-technology-cloud-computings_9167287.mp4"
        type="video/mp4"
      />
      Your browser does not support HTML5 video.
    </video> */}

    {/* 🔥 Overlay for blur and dark tint */}
    <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 backdrop-blur-md z-0"></div>

    <div className="relative z-10">
      <div className="mb-6">
        {/* <img
                  src={logoImage}
                  alt="Prowesstics Logo"
                  className="h-28 w-auto object-contain"
                /> */}
        <h1 className="text-3xl text-[#00ffff] font-bold">
          {/* Prowesstics AI Analytics */}
          Welcome To Conversational AI Assistant
        </h1>
      </div>

      <button
        onClick={onNewChat}
        className="flex items-center gap-2 mb-4 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center transition-colors duration-200"
      >
        <FaPlus size={16} /> New Chat
      </button>

      {/* Upload Excel */}
      <div
        className={`mb-4 ${
          activeSource === "file"
            ? "bg-white/20 border border-yellow-200 rounded-md"
            : ""
        }`}
      >
        <label
          htmlFor="file-upload"
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center cursor-pointer transition-colors duration-200"
        >
          <FaUpload size={16} /> Upload Excel {getSourceStatusIcon("file")}
        </label>
        <input
          id="file-upload"
          type="file"
          accept=".csv, .xlsx, .xls, .tsv, .xlsb"
          onChange={handleFileUpload}
          className="hidden"
        />
        {file && !uploading && (
          <p className="text-xs mt-1 text-center truncate italic">
            Selected: {file.name}
          </p>
        )}
      </div>

      {/* Upload PDF */}
      <div
        className={`mb-4 ${
          activeSource === "pdf"
            ? "bg-white/20 border border-yellow-200 rounded-md"
            : ""
        }`}
      >
        <label
          htmlFor="pdf-upload"
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center cursor-pointer transition-colors duration-200"
        >
          <FaUpload size={16} /> Upload PDF {getSourceStatusIcon("pdf")}
        </label>
        <input
          id="pdf-upload"
          type="file"
          accept=".pdf"
          onChange={handlePdfUpload}
          className="hidden"
        />
        {file && !uploading && (
          <p className="text-xs mt-1 text-center truncate italic">
            Selected: {file.name}
          </p>
        )}
      </div>

      {/* Connect DB */}
      <button
        onClick={onOpenDbModal}
        className={`flex items-center gap-2 mb-6 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center transition-colors duration-200 ${
          activeSource === "database"
            ? "bg-white/20 border border-yellow-200 rounded-md"
            : ""
        }`}
      >
        <FaDatabase size={16} /> Connect to Database{" "}
        {getSourceStatusIcon("database")}
      </button>

      {/* Conversation list */}
      <div
        className="flex flex-col gap-2 overflow-y-auto pr-2"
        style={{ maxHeight: "calc(100vh - 320px)" }}
      >
        {conversations.map((conv) => (
          <div
            key={conv.id}
            className={`rounded-md px-3 py-2 text-sm cursor-pointer transition-colors duration-200 ${
              conv.selected
                ? "bg-yellow-200 text-black font-medium shadow-md"
                : "bg-white/10 hover:bg-white/20"
            }`}
            onClick={() => onSelectConversation(conv.id)}
          >
            <div>{conv.label}</div>
            <div className="text-xs opacity-80">
              {conv.messages && conv.messages.length > 0
                ? `${conv.messages.length} messages, `
                : ""}
              {conv.date}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

//     <div className="relative w-72 text-white flex flex-col justify-between p-4 shadow-lg overflow-hidden">
//       {/* 🔥 Video background for sidebar */}
//       {/* <video
//         autoPlay
//         muted
//         loop
//         className="fixed top-0 right-20 w-full h-full object-cover -z-10"
//       > */}
//       <video
//   autoPlay
//   muted
//   loop
//   playsInline
//   className="fixed top-0 left-0 w-full h-full object-cover z-[-1]"
// >
//         <source
//           src="\videos\vecteezy_circuit-data-neural-network-ai-technology-cloud-computings_9167287.mp4"
//           type="video/mp4"
//         />
//         Your browser does not support HTML5 video.
//       </video>

//       {/* 🔥 Overlay for blur and dark tint */}
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 backdrop-blur-md z-0"></div>

//       <div className="relative z-10">
//         <div className="mb-6">
//           <h1 className="text-3xl text-[#00ffff] font-bold">Prowesstics AI Analytics</h1>
//           {/* <h4>Connect your database and start chatting with your data.</h4> */}
//         </div>

//         <button
//           onClick={onNewChat}
//           className="flex items-center gap-2 mb-4 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center transition-colors duration-200"
//         >
//           <FaPlus size={16} /> New Chat
//         </button>

//         <div className={`mb-4 ${activeSource === 'file' ? 'bg-white/20 border border-yellow-200 rounded-md' : ''}`}>
//           <label htmlFor="file-upload" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center cursor-pointer transition-colors duration-200">
//             <FaUpload size={16} /> Upload Excel {getSourceStatusIcon('file')}
//           </label>
//           <input
//             id="file-upload"
//             type="file"
//             accept=".csv, .xlsx, .xls, .tsv, .xlsb"
//             onChange={handleFileUpload}
//             className="hidden"
//           />
//           {file && !uploading && (
//             <p className="text-xs mt-1 text-center truncate italic">Selected: {file.name}</p>
//           )}
//         </div>

//         <div className={`mb-4 ${activeSource === 'pdf' ? 'bg-white/20 border border-yellow-200 rounded-md' : ''}`}>
//           <label htmlFor="pdf-upload" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center cursor-pointer transition-colors duration-200">
//             <FaUpload size={16} /> Upload PDF {getSourceStatusIcon('pdf')}
//           </label>
//           <input
//             id="pdf-upload"
//             type="file"
//             accept=".pdf"
//             onChange={handlePdfUpload}
//             className="hidden"
//           />
//           {file && !uploading && (
//             <p className="text-xs mt-1 text-center truncate italic">Selected: {file.name}</p>
//           )}
//         </div>

//         <button
//           onClick={onOpenDbModal}
//           className={`flex items-center gap-2 mb-6 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full justify-center transition-colors duration-200 ${activeSource === 'database' ? 'bg-white/20 border border-yellow-200 rounded-md' : ''}`}
//         >
//           <FaDatabase size={16} /> Connect to Database {getSourceStatusIcon('database')}
//         </button>

//         <div className="flex flex-col gap-2 overflow-y-auto pr-2" style={{ maxHeight: 'calc(100vh - 320px)' }}>
//           {conversations.map((conv) => (
//             <div
//               key={conv.id}
//               className={`rounded-md px-3 py-2 text-sm cursor-pointer transition-colors duration-200 ${
//                 conv.selected ? "bg-yellow-200 text-black font-medium shadow-md" : "bg-white/10 hover:bg-white/20"
//               }`}
//               onClick={() => onSelectConversation(conv.id)}
//             >
//               <div>{conv.label}</div>
//               <div className="text-xs opacity-80">
//                 {conv.messages && conv.messages.length > 0 ? `${conv.messages.length} messages, ` : ""}
//                 {conv.date}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="flex items-center justify-between text-xs mt-4"></div>
//     </div>
//   );
}



// // Sidebar.jsx
// import React, { useState } from "react";
// import { FaPlus, FaUpload, FaDatabase, FaCheckCircle } from "react-icons/fa";
// import toast from 'react-hot-toast';

// export default function Sidebar({
//   conversations,
//   onSelectConversation,
//   onNewChat,
//   onOpenDbModal,
//   activeSource,
//   onFileUploaded
// }) {
//   const [uploading, setUploading] = useState(false);

//   const handleFileUpload = async (event) => {
//     const uploadedFile = event.target.files[0];
//     if (!uploadedFile) return;

//     const toastId = toast.loading("Uploading file...");
//     setUploading(true);

//     const formData = new FormData();
//     formData.append("file", uploadedFile);

//     try {
//       const res = await fetch("http://localhost:9000/upload/", {
//         method: "POST",
//         body: formData,
//       });

//       const data = await res.json();
//       if (res.ok) {
//         toast.success("File uploaded successfully!", { id: toastId });
//         if (onFileUploaded) onFileUploaded({ filename: uploadedFile.name });
//       } else {
//         toast.error(data.error || "Upload failed", { id: toastId });
//       }
//     } catch (err) {
//       toast.error("Server error.", { id: toastId });
//     }

//     setUploading(false);
//     event.target.value = null;
//   };

//   return (
//     <div className="w-72 bg-gradient-to-b from-blue-600 to-cyan-500 text-white flex flex-col p-4 shadow-lg">
//       <div>
//         <h2 className="text-xl font-bold mb-4">Conversational Analytics</h2>

//         <button
//           onClick={onNewChat}
//           className="flex items-center gap-2 mb-4 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full"
//         >
//           <FaPlus size={16} /> New Chat
//         </button>

//         <label className="block cursor-pointer bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md text-sm text-center">
//           <input
//             type="file"
//             className="hidden"
//             accept=".csv,.xlsx,.xls,.pdf"
//             onChange={handleFileUpload}
//           />
//           <div className="flex items-center justify-center gap-2">
//             <FaUpload size={16} /> Upload File {activeSource === 'file' && <FaCheckCircle className="text-green-400" />}
//           </div>
//         </label>

//         <button
//           onClick={onOpenDbModal}
//           className="mt-4 flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-md w-full"
//         >
//           <FaDatabase size={16} /> Connect to Database {activeSource === 'database' && <FaCheckCircle className="text-green-400" />}
//         </button>

//         <div className="mt-6 text-sm">
//           <p className="mb-2 text-white/80">Recent Chats</p>
//           <div className="flex flex-col gap-1">
//             {conversations.map(conv => (
//               <div
//                 key={conv.id}
//                 className={`cursor-pointer px-3 py-1 rounded ${conv.selected ? 'bg-yellow-200 text-black font-semibold' : 'hover:bg-white/10'}`}
//                 onClick={() => onSelectConversation(conv.id)}
//               >
//                 {conv.label}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
