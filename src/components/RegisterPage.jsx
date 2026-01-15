// // RegisterPage.jsx
// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// const RegisterPage = () => {
//   const [form, setForm] = useState({ username: "", email: "", password: "" });

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   // const handleSubmit = () => {
//   //   console.log("Registering:", form);
//   // };
// const handleSubmit = async () => {
//     setLoading(true);
//     setError(null);

//     try {
//       const resp = await fetch("http://localhost:9000/api/register/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form)
//       });

//       const data = await resp.json();

//       if (!resp.ok) {
//         setError(JSON.stringify(data));
//         setLoading(false);
//         return;
//       }

//       alert("Registration successful! Please login.");
//       navigate("/login");
//     } catch (err) {
//       setError("Network error");
//     } finally {
//       setLoading(false);
//     }
//   };


//   return (
//     // <div className="relative h-screen w-screen overflow-hidden">
//     //   <video autoPlay muted loop className="absolute top-0 left-0 w-full h-full object-cover -z-10">
//     //     <source src="/videos/vecteezy_circuit-data-neural-network-ai-technology-cloud-computings_9167287.mp4" type="video/mp4" />
//     //   </video>
//     <div
//     className="relative h-screen w-screen overflow-hidden bg-cover bg-center"
//     // className="relative h-screen w-screen overflow-hidden bg-cover bg-center brightness-125"
//     style={{
//       backgroundImage: `url('/bg44.png')`, // put your image in public/images/
//     }}
//   >
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-30 z-0"></div>

//       {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg w-[450px] text-center"> */}
//       {/* <div className="absolute top-1/2 left-[65%] transform  -translate-y-1/2 z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg w-[450px] text-center"> */}
//       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
//                   z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg 
//                   w-[400px] text-center">
//         <h2 className="text-2xl font-semibold text-[#00ffff] mb-6">Create Your Account</h2>
//         <input
//           type="text"
//           name="username"
//           placeholder="Username"
//           value={form.username}
//           onChange={handleChange}
//           className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={handleChange}
//           className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={handleChange}
//           className="w-full mb-6 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//         />
//         <button
//           onClick={handleSubmit}
//           className="w-full py-2 bg-[#00ffff] text-black font-semibold rounded hover:bg-white hover:text-black transition"
//         >
//           Sign Up
//         </button>
//         <p className="mt-4 text-white">
//           Already have an account?{" "}
//           <Link to="/login" className="text-[#00ffff] hover:underline">Sign In</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default RegisterPage;




import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const resp = await fetch(`${API_URL}/api/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await resp.json();

      if (!resp.ok) {
        setError(data.detail || "Registration failed");
        toast.error(data.detail || "Registration failed");
        setLoading(false);
        return;
      }

      toast.success("Registration successful! Please login.");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError("Network error. Please try again.");
      toast.error("Network error. Please try again.");
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 w-full h-full flex items-center justify-center overflow-hidden"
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

        .register-box {
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .input-glow:focus {
          box-shadow: 0 0 20px rgba(0, 255, 255, 0.6);
          border-color: #00ffff;
        }
      `}</style>

      {/* Animated Background Layer */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="orb orb3"></div>
        <div className="orb orb4"></div>

        {/* Floating Bubbles */}
        {/* Floating Bubbles */}
        <div className="bubble" style={{ width: '80px', height: '80px', top: '20%', left: '10%', animationDelay: '0s' }}></div>
        <div className="bubble" style={{ width: '60px', height: '60px', top: '70%', left: '80%', animationDelay: '5s' }}></div>
        <div className="bubble" style={{ width: '100px', height: '100px', top: '50%', right: '15%', animationDelay: '10s' }}></div>
        <div className="bubble" style={{ width: '50px', height: '50px', bottom: '20%', left: '70%', animationDelay: '15s' }}></div>
        <div className="bubble" style={{ width: '70px', height: '70px', top: '15%', right: '40%', animationDelay: '8s' }}></div>
        {/* ✅ Added two more bubbles on the LEFT side */}
        <div className="bubble" style={{ width: '50px', height: '50px', bottom: '25%', left: '20%', animationDelay: '12s' }}></div>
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

      {/* Register Box */}
      {/* <div className="relative z-10 bg-white bg-opacity-15 backdrop-blur-xl p-10 rounded-2xl shadow-2xl w-[400px] text-center border border-white border-opacity-30 register-box"> */}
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 mb-8 drop-shadow-lg">
          Create Your Account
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
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-95 border-2 border-transparent focus:outline-none input-glow transition-all duration-300 text-gray-800 placeholder-gray-500"
              required
              disabled={loading}
            />
          </div>

          <div className="relative mb-4">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-95 border-2 border-transparent focus:outline-none input-glow transition-all duration-300 text-gray-800 placeholder-gray-500"
              required
              disabled={loading}
            />
          </div>

          <div className="relative mb-6">
            <input
              type="password"
              name="password"
              placeholder="Password (min. 8 characters)"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-95 border-2 border-transparent focus:outline-none input-glow transition-all duration-300 text-gray-800 placeholder-gray-500"
              required
              minLength={8}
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
                Signing Up...
              </span>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        <p className="mt-6 text-white text-sm drop-shadow-md">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-300 hover:text-cyan-200 font-semibold hover:underline transition-colors">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;


// ============================================
// RegisterPage.jsx3010 ui changed bubble
// ============================================
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";

// const RegisterPage = () => {
//   const [form, setForm] = useState({ username: "", email: "", password: "" });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   // const API_URL = "https://conv.prowesstics.space";
//   // const API_URL = 'http://localhost:8000';
//   const API_URL =
//   import.meta.env.VITE_API_URL

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setError(null); // Clear error on input change
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     try {
//       const resp = await fetch(`${API_URL}/api/register/`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form)
//       });

//       const data = await resp.json();

//       if (!resp.ok) {
//         // Handle validation errors
//         if (data.username) setError(data.username[0]);
//         else if (data.email) setError(data.email[0]);
//         else if (data.password) setError(data.password[0]);
//         else setError("Registration failed. Please try again.");

//         if (error) toast.error(error);
//         setLoading(false);
//         return;
//       }

//       toast.success("Registration successful! Please login.");
//       navigate("/");
//     } catch (err) {
//       setError("Network error. Please try again.");
//       toast.error("Network error. Please try again.");
//       console.error("Registration error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div 
//       className="relative h-screen w-screen overflow-hidden bg-cover bg-center"
//       style={{ backgroundImage: `url('/bg44.png')` }}
//     >
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-30 z-0"></div>

//       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg w-[400px] text-center">
//         <h2 className="text-2xl font-semibold text-[#00ffff] mb-6">
//           Create Your Account
//         </h2>

//         {error && (
//           <div className="mb-4 p-3 bg-red-500 bg-opacity-80 text-white rounded text-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="username"
//             placeholder="Username"
//             value={form.username}
//             onChange={handleChange}
//             className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             disabled={loading}
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             disabled={loading}
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password (min. 8 characters)"
//             value={form.password}
//             onChange={handleChange}
//             className="w-full mb-6 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             minLength="8"
//             disabled={loading}
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 bg-[#00ffff] text-black font-semibold rounded hover:bg-white hover:text-black transition disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? "Signing Up..." : "Sign Up"}
//           </button>
//         </form>

//         <p className="mt-4 text-white">
//           Already have an account?{" "}
//           <Link to="/" className="text-[#00ffff] hover:underline">
//             Sign In
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default RegisterPage;



// // ============================================
// // RegisterPage.jsx
// // ============================================
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const RegisterPage = () => {
//   const [form, setForm] = useState({ username: "", email: "", password: "" });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setError(null); // Clear error on input change
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     try {
//       const resp = await fetch("http://localhost:9000/api/register/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form)
//       });

//       const data = await resp.json();

//       if (!resp.ok) {
//         // Handle validation errors
//         if (data.username) setError(data.username[0]);
//         else if (data.email) setError(data.email[0]);
//         else if (data.password) setError(data.password[0]);
//         else setError("Registration failed. Please try again.");
        
//         setLoading(false);
//         return;
//       }

//       alert("Registration successful! Please login.");
//       navigate("/");
//     } catch (err) {
//       setError("Network error. Please try again.");
//       console.error("Registration error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div 
//       className="relative h-screen w-screen overflow-hidden bg-cover bg-center"
//       style={{ backgroundImage: `url('/bg44.png')` }}
//     >
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-30 z-0"></div>

//       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-lg shadow-lg w-[400px] text-center">
//         <h2 className="text-2xl font-semibold text-[#00ffff] mb-6">
//           Create Your Account
//         </h2>

//         {error && (
//           <div className="mb-4 p-3 bg-red-500 bg-opacity-80 text-white rounded text-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="username"
//             placeholder="Username"
//             value={form.username}
//             onChange={handleChange}
//             className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             disabled={loading}
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             className="w-full mb-4 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             disabled={loading}
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password (min. 8 characters)"
//             value={form.password}
//             onChange={handleChange}
//             className="w-full mb-6 px-4 py-2 rounded bg-white bg-opacity-80 border focus:outline-none"
//             required
//             minLength="8"
//             disabled={loading}
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 bg-[#00ffff] text-black font-semibold rounded hover:bg-white hover:text-black transition disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? "Signing Up..." : "Sign Up"}
//           </button>
//         </form>

//         <p className="mt-4 text-white">
//           Already have an account?{" "}
//           <Link to="/" className="text-[#00ffff] hover:underline">
//             Sign In
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default RegisterPage;