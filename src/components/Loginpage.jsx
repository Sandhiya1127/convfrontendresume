// // import React from "react";

// // const LoginPage = ({ onLogin }) => {
// //   const containerStyle = {
// //     position: "relative",
// //     height: "100vh",
// //     width: "100vw",
// //     overflow: "hidden",
// //   };

// //   const videoStyle = {
// //     position: "absolute",
// //     top: 0,
// //     left: 0,
// //     height: "100%",
// //     width: "100%",
// //     objectFit: "cover",
// //     zIndex: -1,
// //   };

// //   const overlayStyle = {
// //     position: "absolute",
// //     top: 0,
// //     left: 0,
// //     height: "100%",
// //     width: "100%",
// //     backgroundColor: "rgba(0,0,0,0.4)", // dark overlay for readability
// //     zIndex: 0,
// //   };

// //   const boxStyle = {
// //     position: "relative",
// //     zIndex: 1,
// //     background: "rgba(255, 255, 255, 0.85)",
// //     padding: "30px 40px",
// //     borderRadius: "10px",
// //     textAlign: "center",
// //     boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
// //   };

// //   const inputStyle = {
// //     display: "block",
// //     width: "100%",
// //     margin: "10px 0",
// //     padding: "10px",
// //     fontSize: "16px",
// //     border: "1px solid #ccc",
// //     borderRadius: "4px",
// //   };

// //   const buttonStyle = {
// //     padding: "10px 20px",
// //     fontSize: "16px",
// //     cursor: "pointer",
// //     backgroundColor: "#007bff",
// //     color: "#fff",
// //     border: "none",
// //     borderRadius: "4px",
// //   };

// //   const headingStyle = {
// //     marginBottom: "20px",
// //     color: "#333",
// //   };

// //   const centerStyle = {
// //     position: "absolute",
// //     top: "50%",
// //     left: "420px",
// //     transform: "translate(-50%, -50%)",
// //     height: "400px",
// //     width: "500px",
// //     zIndex: 0,
// //   };

// //   return (
// //     <div style={containerStyle}>
// //       <video autoPlay muted loop style={videoStyle}>
// //         <source src="\public\videos\vecteezy_circuit-data-neural-network-ai-technology-cloud-computing_9167287.mp4" type="video/mp4" />
// //         Your browser does not support HTML5 video.
// //       </video>
// //       <div style={overlayStyle}></div>
// //       <div style={centerStyle}>
// //         <div style={boxStyle}>
// //           <h2 style={headingStyle}>Welcome to Prowesstics AI</h2>
// //           <input type="text" placeholder="Username" style={inputStyle} />
// //           <input type="password" placeholder="Password" style={inputStyle} />
// //           <button onClick={onLogin} style={buttonStyle}>Login</button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default LoginPage;
// import React from "react";

// const LoginPage = ({ onLogin }) => {
//   return (
//     <div className="relative h-screen w-screen overflow-hidden">
//       <video
//         autoPlay
//         muted
//         loop
//         className="absolute top-0 left-0 w-full h-full object-cover -z-10"
//       >
//         <source
//           src="/videos/vecteezy_circuit-data-neural-network-ai-technology-cloud-computings_9167287.mp4"
//           type="video/mp4"
//         />
//         Your browser does not support HTML5 video.
//       </video>

//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 z-1"></div>

//       <div className="absolute top-1/2 right-20 transform -translate-y-1/2 flex justify-center items-center">
//         <div className="relative z-10 bg-white bg-opacity-20 backdrop-blur-md p-10 rounded-lg text-center shadow-lg min-w-[550px] min-h-[250px]">
//           <h2 className="mb-5 text-[#00ffff] text-xl font-semibold">
//             Welcome to Prowesstics AI
//           </h2>
//           <input
//             type="text"
//             placeholder="Username"
//             className="block w-full my-2 px-3 py-2 text-base border border-gray-300 rounded bg-white bg-opacity-80 focus:outline-none"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             className="block w-full my-2 px-3 py-2 text-base border border-gray-300 rounded bg-white bg-opacity-80 focus:outline-none"
//           />
//           <button
//             onClick={onLogin}
//             className="mt-3 px-5 py-2 text-base rounded bg-blue-600 text-white hover:bg-blue-700 focus:outline-none"
//           >
//             Login
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


// // LoginPage.jsx
// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// const LoginPage = ({ onLogin }) => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   return (
//     <div className="relative h-screen w-screen overflow-hidden">
//       <video autoPlay muted loop className="absolute top-0 left-0 w-full h-full object-cover -z-10">
//         <source src="/videos/vecteezy_circuit-data-neural-network-ai-technology-cloud-computings_9167287.mp4" type="video/mp4" />
//       </video>
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60 z-0"></div>

//       {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg w-[400px] text-center"> */}
//       <div className="absolute top-1/2 left-[65%] transform  -translate-y-1/2 z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg w-[400px] text-center">

//         <h2 className="text-2xl font-semibold text-[#00ffff] mb-6">Login to Prowesstics AI</h2>
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full mb-6 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//         />
//         <button
//           onClick={onLogin}
//           className="w-full py-2 bg-[#00ffff] text-black font-semibold rounded hover:bg-white hover:text-black transition"
//         >
//           Sign In
//         </button>
//         <p className="mt-4 text-white">
//           Don't have an account?{" "}
//           <Link to="/register" className="text-[#00ffff] hover:underline">Sign Up</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;

// // LoginPage.jsx
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const LoginPage = ({ onLogin }) => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   // const handleSubmit = () => {
//   //   // 👉 Dummy login always succeeds
//   //   onLogin();
//   //   navigate("/chat"); // 🚀 redirect after login
//   // };
// const handleSubmit = async () => {
//     setLoading(true);
//     setError(null);

//     try {
//       const resp = await fetch("http://localhost:9000/api/login/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password })
//       });

//       const data = await resp.json();

//       if (!resp.ok) {
//         setError(data.detail || "Login failed");
//         setLoading(false);
//         return;
//       }

//       // Save tokens in localStorage
//       localStorage.setItem("access_token", data.access);
//       localStorage.setItem("refresh_token", data.refresh);

//       onLogin(); // update parent state
//       navigate("/chat");
//     } catch (err) {
//       setError("Network error");
//     } finally {
//       setLoading(false);
//     }
//   };


//   return (
//     // <div className="relative h-screen w-screen overflow-hidden">
//     //   <video autoPlay muted loop className="absolute top-0 left-0 w-full h-full object-cover -z-10">
//     //     <source
//     //       src="/videos/vecteezy_circuit-data-neural-network-ai-technology-cloud-computings_9167287.mp4"
//     //       type="video/mp4"
//     //     />
//     //   </video>
//     <div
//     className="relative h-screen w-screen overflow-hidden bg-cover bg-center"
//     style={{
//       backgroundImage: `url('/bg33.png')`, // put your image in public/images/
//     }}
//   >
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-30 z-0"></div>

//       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
//                   z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg 
//                   w-[400px] text-center">
//         <h2 className="text-2xl font-semibold text-[#00ffff] mb-6">
//           Login to Prowesstics AI
//         </h2>
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full mb-6 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//         />
//         <button
//           onClick={handleSubmit}
//           className="w-full py-2 bg-[#00ffff] text-black font-semibold rounded hover:bg-white hover:text-black transition"
//         >
//           Sign In
//         </button>
//         <p className="mt-4 text-white">
//           Don’t have an account?{" "}
//           <Link to="/register" className="text-[#00ffff] hover:underline">
//             Sign Up
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;



import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const resp = await fetch(`${API_URL}/api/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await resp.json();

      if (!resp.ok) {
        setError(data.detail || "Login failed");
        toast.error(data.detail || "Login failed");
        setLoading(false);
        return;
      }

      // Save tokens in localStorage
      localStorage.setItem("access_token", data.access);
      localStorage.setItem("refresh_token", data.refresh);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Login successful!");
      onLogin(); // update parent state
      navigate("/chat");
    } catch (err) {
      setError("Network error. Please try again.");
      toast.error("Network error. Please try again.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full flex items-center justify-center overflow-hidden"
      style={{
        // background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #1e3a8a 100%)",
        background: "linear-gradient(135deg, #0f172a 0%, #1e40af 50%, #1e3a8a 100%)",
      }}
    >
      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0px) translateX(0px) scale(1);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-50px) translateX(30px) scale(1.1);
            opacity: 0.7;
          }
          100% {
            transform: translateY(0px) translateX(0px) scale(1);
            opacity: 0.5;
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(0, 255, 255, 0.5);
          }
        }

        @keyframes drift {
          0% {
            transform: translate(0, 0) rotate(0deg);
          }
          33% {
            transform: translate(30px, -30px) rotate(120deg);
          }
          66% {
            transform: translate(-20px, 20px) rotate(240deg);
          }
          100% {
            transform: translate(0, 0) rotate(360deg);
          }
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          opacity: 0.5;
          filter: blur(80px);
          animation: float 20s ease-in-out infinite;
          pointer-events: none;
        }

        .orb1 {
          width: 400px;
          height: 400px;
          background: #00f5ff;
          top: 10%;
          left: 15%;
          animation-delay: 0s;
        }

        .orb2 {
          width: 500px;
          height: 500px;
          background: #60a5fa;
          bottom: 5%;
          right: 10%;
          animation-delay: 3s;
        }

        .orb3 {
          width: 350px;
          height: 350px;
          background: #14b8a6;
          top: 60%;
          left: 30%;
          animation-delay: 6s;
        }

        .orb4 {
          width: 300px;
          height: 300px;
          background: #a78bfa;
          top: 30%;
          right: 20%;
          animation-delay: 9s;
        }

        .bubble {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(100, 200, 255, 0.4));
          box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.4);
          animation: drift 25s ease-in-out infinite;
          pointer-events: none;
        }

        .sparkle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: white;
          border-radius: 50%;
          animation: sparkle 3s ease-in-out infinite;
          box-shadow: 0 0 6px white;
          pointer-events: none;
        }

        .login-box {
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .input-glow:focus {
          box-shadow: 0 0 20px rgba(0, 255, 255, 0.6);
          border-color: #00ffff;
        }
      `}</style>

      {/* Animated Background Layer - Fixed positioning */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="orb orb3"></div>
        <div className="orb orb4"></div>

        {/* Floating Bubbles */}
        <div className="bubble" style={{ width: '80px', height: '80px', top: '20%', left: '10%', animationDelay: '0s' }}></div>
        <div className="bubble" style={{ width: '60px', height: '60px', top: '70%', left: '80%', animationDelay: '5s' }}></div>
        <div className="bubble" style={{ width: '100px', height: '100px', top: '50%', right: '15%', animationDelay: '10s' }}></div>
        <div className="bubble" style={{ width: '50px', height: '50px', bottom: '20%', left: '70%', animationDelay: '15s' }}></div>
        <div className="bubble" style={{ width: '70px', height: '70px', top: '15%', right: '40%', animationDelay: '8s' }}></div>
        {/* ✅ Added two more bubbles on the LEFT side */}
        <div className="bubble" style={{ width: '40px', height: '40px', bottom: '25%', left: '20%', animationDelay: '12s' }}></div>
        {/* <div className="bubble" style={{ width: '75px', height: '75px', top: '40%', left: '5%', animationDelay: '18s' }}></div> */}

        {/* Sparkle Effects */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="sparkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          ></div>
        ))}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>

      {/* Login Box - Centered with relative positioning */}
      {/* <div className="relative z-10 bg-white bg-opacity-15 backdrop-blur-xl p-10 rounded-2xl shadow-2xl w-[400px] text-center border border-white border-opacity-30 login-box"> */}
      <div
  className="relative z-10 p-10 rounded-2xl shadow-2xl w-[400px] text-center border border-white border-opacity-30 login-box"
  style={{
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderRadius: "16px",
  }}
>
        {/* Logo/Icon */}
        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 mb-8 drop-shadow-lg">
          Login to Conversational AI
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-500 bg-opacity-90 text-white rounded-lg shadow-lg animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-95 border-2 border-transparent focus:outline-none input-glow transition-all duration-300 text-gray-800 placeholder-gray-500"
              required
              disabled={loading}
            />
          </div>

          <div className="relative mb-6">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-95 border-2 border-transparent focus:outline-none input-glow transition-all duration-300 text-gray-800 placeholder-gray-500"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-lg hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-cyan-500/50"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing In...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <p className="mt-6 text-white text-sm drop-shadow-md">
          Don't have an account?{" "}
          <Link to="/register" className="text-cyan-300 hover:text-cyan-200 font-semibold hover:underline transition-colors">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;

// ============================================
// LoginPage.jsx3010ui chnaged bubble
// ============================================
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";

// const LoginPage = ({ onLogin }) => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   // const API_URL = "https://conv.prowesstics.space";
//   // const API_URL = 'http://localhost:8000';
//   const API_URL =
//   import.meta.env.VITE_API_URL


// const user = JSON.parse(localStorage.getItem("user"));
// const userId = user?.id || "guest_user";

// // body: JSON.stringify({ user_id: userId });


//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     try {
//       const resp = await fetch(`${API_URL}/api/login/`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password })
//       });

//       const data = await resp.json();

//       if (!resp.ok) {
//         setError(data.detail || "Login failed");
//         toast.error(data.detail || "Login failed");
//         setLoading(false);
//         return;
//       }

//       // Save tokens in localStorage
//       localStorage.setItem("access_token", data.access);
//       localStorage.setItem("refresh_token", data.refresh);
//       localStorage.setItem("user", JSON.stringify(data.user));

//       toast.success("Login successful!");
//       onLogin(); // update parent state
//       navigate("/chat");
//     } catch (err) {
//       setError("Network error. Please try again.");
//       toast.error("Network error. Please try again.");
//       console.error("Login error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div 
//       className="relative h-screen w-screen overflow-hidden bg-cover bg-center"
//       style={{ backgroundImage: `url('/bg33.png')` }}
//     >
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-30 z-0"></div>
      
//       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg w-[400px] text-center">
//         <h2 className="text-2xl font-semibold text-[#00ffff] mb-6">
//           Login to Prowesstics AI
//         </h2>

//         {error && (
//           <div className="mb-4 p-3 bg-red-500 bg-opacity-80 text-white rounded">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             disabled={loading}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full mb-6 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             disabled={loading}
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 bg-[#00ffff] text-black font-semibold rounded hover:bg-white hover:text-black transition disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? "Signing In..." : "Sign In"}
//           </button>
//         </form>

//         <p className="mt-4 text-white">
//           Don't have an account?{" "}
//           <Link to="/register" className="text-[#00ffff] hover:underline">
//             Sign Up
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


// // ============================================
// // LoginPage.jsx
// // ============================================
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const LoginPage = ({ onLogin }) => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     try {
//       const resp = await fetch("http://localhost:9000/api/login/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password })
//       });

//       const data = await resp.json();

//       if (!resp.ok) {
//         setError(data.detail || "Login failed");
//         setLoading(false);
//         return;
//       }

//       // Save tokens in localStorage
//       localStorage.setItem("access_token", data.access);
//       localStorage.setItem("refresh_token", data.refresh);
//       localStorage.setItem("user", JSON.stringify(data.user));

//       onLogin(); // update parent state
//       navigate("/chat");
//     } catch (err) {
//       setError("Network error. Please try again.");
//       console.error("Login error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div 
//       className="relative h-screen w-screen overflow-hidden bg-cover bg-center"
//       style={{ backgroundImage: `url('/bg33.png')` }}
//     >
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-30 z-0"></div>
      
//       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg w-[400px] text-center">
//         <h2 className="text-2xl font-semibold text-[#00ffff] mb-6">
//           Login to Prowesstics AI
//         </h2>

//         {error && (
//           <div className="mb-4 p-3 bg-red-500 bg-opacity-80 text-white rounded">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             disabled={loading}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full mb-6 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             disabled={loading}
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 bg-[#00ffff] text-black font-semibold rounded hover:bg-white hover:text-black transition disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? "Signing In..." : "Sign In"}
//           </button>
//         </form>

//         <p className="mt-4 text-white">
//           Don't have an account?{" "}
//           <Link to="/register" className="text-[#00ffff] hover:underline">
//             Sign Up
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;