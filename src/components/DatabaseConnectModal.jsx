// import React, { useState } from 'react';
// import { FaTimes } from 'react-icons/fa';
// import { toast } from 'react-hot-toast';

// export default function DatabaseConnectModal({ isOpen, onClose, onConnect }) {
//   const [host, setHost] = useState('');
//   const [port, setPort] = useState('5432');
//   const [database, setDatabase] = useState('');
//   const [user, setUser] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
// const handleSubmit = async (e) => {
//   e.preventDefault();
//   setError('');

//   if (!host || !database || !user || !password) {
//     setError("Please fill in all required fields.");
//     return;
//   }

//   setIsLoading(true);
//   const loadingToastId = toast.loading("Connecting to database...");

//   try {
//     const response = await fetch("http://localhost:9000/api/ask_qwen_db/", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         question: "Test connection",
//         db_config: { host, port, database, user, password }
//       })
//     });

//     const data = await response.json();
//     if (response.ok) {
//       toast.success("Connected successfully!", { id: loadingToastId });
//       onConnect({ host, port, database, user, password });
//       onClose();
//     } else {
//       toast.error(data.error || "Connection failed", { id: loadingToastId });
//       setError(data.error);
//     }
//   } catch (err) {
//     toast.error("Server unreachable", { id: loadingToastId });
//     setError("Server unreachable");
//   } finally {
//     setIsLoading(false);
//   }
// };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
//       <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative animate-fade-in">
//         <div className="flex justify-between items-center border-b pb-3 mb-4">
//           <h2 className="text-xl font-semibold text-gray-800">Connect to PostgreSQL</h2>
//           <button onClick={onClose} className="text-gray-500 hover:text-gray-700" disabled={isLoading}>
//             <FaTimes size={18} />
//           </button>
//         </div>

//         {error && (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Host *</label>
//             <input type="text" className="w-full px-3 py-2 border rounded-lg" value={host} onChange={(e) => setHost(e.target.value)} disabled={isLoading} />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Port</label>
//             <input type="number" className="w-full px-3 py-2 border rounded-lg" value={port} onChange={(e) => setPort(e.target.value)} disabled={isLoading} />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Database *</label>
//             <input type="text" className="w-full px-3 py-2 border rounded-lg" value={database} onChange={(e) => setDatabase(e.target.value)} disabled={isLoading} />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">User *</label>
//             <input type="text" className="w-full px-3 py-2 border rounded-lg" value={user} onChange={(e) => setUser(e.target.value)} disabled={isLoading} />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
//             <input type="password" className="w-full px-3 py-2 border rounded-lg" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading} />
//           </div>

//           <div className="flex justify-end pt-4">
//             <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50" disabled={isLoading}>
//               {isLoading ? 'Connecting...' : 'Connect'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// last working 25/6/25
// import React, { useState } from 'react';
// import { FaTimes } from 'react-icons/fa';
// import { toast } from 'react-hot-toast';

// export default function DatabaseConnectModal({ isOpen, onClose, onConnect }) {
//   const [host, setHost] = useState('');
//   const [port, setPort] = useState('5432');
//   const [database, setDatabase] = useState('');
//   const [user, setUser] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     if (!host || !database || !user || !password) {
//       setError("Please fill in all required fields.");
//       return;
//     }

//     setIsLoading(true);
//     const loadingToastId = toast.loading("Connecting to database...");

//     try {
//       const response = await fetch("http://localhost:9000/api/ask_qwen_db/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           question: "List all schemas and tables",
//           db_config: { host, port, database, user, password }
//         })
//       });

//       const data = await response.json();
//       if (response.ok) {
//         toast.success("Connected successfully!", { id: loadingToastId });
//         onConnect({ host, port, database, user, password });
//         onClose();
//       } else {
//         toast.error(data.error || "Connection failed", { id: loadingToastId });
//         setError(data.error);
//       }
//     } catch (err) {
//       toast.error("Server unreachable", { id: loadingToastId });
//       setError("Server unreachable");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
//       <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative animate-fade-in">
//         <div className="flex justify-between items-center border-b pb-3 mb-4">
//           <h2 className="text-xl font-semibold text-gray-800">Connect to PostgreSQL</h2>
//           <button onClick={onClose} className="text-gray-500 hover:text-gray-700" disabled={isLoading}>
//             <FaTimes size={18} />
//           </button>
//         </div>

//         {error && (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Host *</label>
//             <input type="text" className="w-full px-3 py-2 border rounded-lg" value={host} onChange={(e) => setHost(e.target.value)} disabled={isLoading} />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Port</label>
//             <input type="number" className="w-full px-3 py-2 border rounded-lg" value={port} onChange={(e) => setPort(e.target.value)} disabled={isLoading} />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Database *</label>
//             <input type="text" className="w-full px-3 py-2 border rounded-lg" value={database} onChange={(e) => setDatabase(e.target.value)} disabled={isLoading} />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">User *</label>
//             <input type="text" className="w-full px-3 py-2 border rounded-lg" value={user} onChange={(e) => setUser(e.target.value)} disabled={isLoading} />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
//             <input type="password" className="w-full px-3 py-2 border rounded-lg" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading} />
//           </div>

//           <div className="flex justify-end pt-4">
//             <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50" disabled={isLoading}>
//               {isLoading ? 'Connecting...' : 'Connect'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }




// // DatabaseConnectModal.jsx
// import React, { useState } from 'react';
// import { Dialog } from '@headlessui/react';
// import toast from 'react-hot-toast';

// export default function DatabaseConnectModal({ isOpen, onClose, onConnect }) {
//   const [form, setForm] = useState({
//     dialect: 'postgresql',
//     host: '',
//     port: '5432',
//     username: '',
//     password: '',
//     database: '',
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const toastId = toast.loading("Connecting to database...");

//     const formData = new FormData();
//     formData.append("db_config", JSON.stringify(form));

//     try {
//       const res = await fetch("https://conv.prowesstics.space/api/upload_file/", {
//         method: "POST",
//         body: formData
//       });

//       const data = await res.json();
//       if (res.ok) {
//         toast.success("Connected and schema embedded!", { id: toastId });
//         onConnect(form);
//         onClose();
//       } else {
//         toast.error(data.error || "Connection failed", { id: toastId });
//       }
//     } catch (err) {
//       toast.error("Server error", { id: toastId });
//     }
//   };

//   return (
//     <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//       <Dialog.Panel className="bg-white p-6 rounded-lg w-full max-w-md shadow-xl">
//         <Dialog.Title className="text-xl font-semibold text-gray-800 mb-4 text-center">Connect to Database</Dialog.Title>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {Object.entries(form).map(([key, value]) => (
//             <div key={key}>
//               <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{key}</label>
//               <input
//                 type="text"
//                 placeholder={`Enter ${key}`}
//                 value={value}
//                 onChange={(e) => setForm(prev => ({ ...prev, [key]: e.target.value }))}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>
//           ))}
//           <div className="flex justify-end gap-3 pt-2">
//             <button type="button" onClick={onClose} className="text-sm px-4 py-2 text-gray-600 hover:underline">Cancel</button>
//             <button type="submit" className="bg-blue-600 text-white text-sm px-4 py-2 rounded-md hover:bg-blue-700 shadow">Connect</button>
//           </div>
//         </form>
//       </Dialog.Panel>
//     </Dialog>
//   );
// }



// for database new code 25/6/25
import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

export default function DatabaseConnectModal({ isOpen, onClose, onConnect }) {
  const [dbType, setDbType] = useState('USE_POSTGRESQL');
  const [host, setHost] = useState('');
  const [port, setPort] = useState('5432');
  const [database, setDatabase] = useState('');
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);


  // const API_URL = "https://conv.prowesstics.space";
  const API_URL =
  import.meta.env.VITE_API_URL

  // with static userid

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError('');

  //   if (!database || !user || !password || (dbType !== 'USE_LOCALDB' && !host)) {
  //     setError("Please fill in all required fields.");
  //     return;
  //   }

  //   setIsLoading(true);
  //   const loadingToastId = toast.loading("Connecting to database...");

  //   let payload = {
  //     db_uri: dbType,
  //     user_id: "test_user_001",
  //     question: "Test connection"
  //   };

  //   if (dbType === "USE_POSTGRESQL") {
  //     payload = {
  //       ...payload,
  //       postgres_host: host,
  //       postgres_port: port,
  //       postgres_db: database,
  //       postgres_user: user,
  //       postgres_password: password
  //     };
  //   } else if (dbType === "USE_MYSQL") {
  //     payload = {
  //       ...payload,
  //       mysql_host: host,
  //       mysql_user: user,
  //       mysql_password: password,
  //       mysql_db: database
  //     };
  //   }

  //   try {
  //     const response = await fetch("http://localhost:9000/api/connect_database/", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(payload)
  //     });

  //     const data = await response.json();
  //     // if (response.ok) {
  //     if (response.ok) {
  //     // ✅ Update sessionStorage with fresh session_id
  //     if (data.session_id) {
  //       sessionStorage.setItem("db_session_id", data.session_id);
  //     }
  //       toast.success("Connected successfully!", { id: loadingToastId });
  //       onConnect({ dbType, host, port, database, user, password, session_id: data.session_id });
  //       onClose();
  //     } else {
  //       toast.error(data.error || "Connection failed", { id: loadingToastId });
  //       setError(data.error);
  //     }
  //   } catch (err) {
  //     toast.error("Server unreachable", { id: loadingToastId });
  //     setError("Server unreachable");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };



  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  if (!database || !user || !password || (dbType !== 'USE_LOCALDB' && !host)) {
    setError("Please fill in all required fields.");
    return;
  }

  setIsLoading(true);
  const loadingToastId = toast.loading("Connecting to database...");

  // ✅ Get user_id from localStorage
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const userId = currentUser?.id || "default_user"; // Fallback

  let payload = {
    db_uri: dbType,
    user_id: userId,
    question: "Test connection"
  };

  if (dbType === "USE_POSTGRESQL") {
    payload = {
      ...payload,
      postgres_host: host,
      postgres_port: port,
      postgres_db: database,
      postgres_user: user,
      postgres_password: password
    };
  } else if (dbType === "USE_MYSQL") {
    payload = {
      ...payload,
      mysql_host: host,
      mysql_user: user,
      mysql_password: password,
      mysql_db: database
    };
  }

  try {
    const response = await fetch(`${API_URL}/api/connect_database/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (response.ok) {
      // ✅ Store new session_id in sessionStorage
      if (data.session_id) {
        sessionStorage.setItem("db_session_id", data.session_id);
      }

      toast.success("Connected successfully!", { id: loadingToastId });
      onConnect({ dbType, host, port, database, user, password, session_id: data.session_id });
      onClose();
    } else {
      toast.error(data.error || "Connection failed", { id: loadingToastId });
      setError(data.error);
    }
  } catch (err) {
    toast.error("Server unreachable", { id: loadingToastId });
    setError("Server unreachable");
  } finally {
    setIsLoading(false);
  }
};


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative animate-fade-in">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Connect to Database</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700" disabled={isLoading}>
            <FaTimes size={18} />
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Database Type *</label>
            <select
              className="w-full px-3 py-2 border rounded-lg"
              value={dbType}
              onChange={(e) => setDbType(e.target.value)}
              disabled={isLoading}
            >
              <option value="USE_POSTGRESQL">PostgreSQL</option>
              <option value="USE_MYSQL">MySQL</option>
              <option value="USE_LOCALDB">SQLite (Local)</option>
            </select>
          </div>

          {dbType !== "USE_LOCALDB" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Host *</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-lg"
                  value={host}
                  onChange={(e) => setHost(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Port</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border rounded-lg"
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Database *</label>
            <input
              type="text"
              className="w-full px-3 py-2 border rounded-lg"
              value={database}
              onChange={(e) => setDatabase(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">User *</label>
            <input
              type="text"
              className="w-full px-3 py-2 border rounded-lg"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
            <input
              type="password"
              className="w-full px-3 py-2 border rounded-lg"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? 'Connecting...' : 'Connect'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}