import React, { useState } from "react";

const SQLToggle = ({ sql }) => {
  const [showSQL, setShowSQL] = useState(false);
    console.log("SQL RECEIVED:", sql);

  if (!sql) return null;

  return (
    <div className="mt-2 bg-gray-100 p-2 rounded text-sm font-mono relative max-w-[85%]">
      <button
        onClick={() => setShowSQL(prev => !prev)}
        className="absolute top-1 right-2 text-xs text-blue-600 hover:underline"
      >
        {showSQL ? "Hide SQL" : "Show SQL"}
      </button>
      {showSQL && (
        <pre className="whitespace-pre-wrap break-words text-gray-800 mt-5">
          {sql}
        </pre>
      )}
    </div>
  );
};

export default SQLToggle;
