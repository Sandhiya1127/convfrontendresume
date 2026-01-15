import React from 'react';
import { FiThumbsUp, FiThumbsDown } from 'react-icons/fi';

/**
 * Fixed Feedback Buttons Component
 * ✅ Properly hides for corpus responses
 * ✅ Prevents duplicate submissions
 * ✅ Shows appropriate state
 */

const FeedbackButtons = ({ msg, conversationsData, setConversationsData, setInput, handleSend, handleFeedback  }) => {
  // ✅ FIX: Check hide_feedback flag from backend OR from_corpus flag
  if (msg.hide_feedback || msg.from_corpus) {
    console.log("✅ Hiding feedback buttons (corpus response)", {
      hide_feedback: msg.hide_feedback,
      from_corpus: msg.from_corpus
    });
    return null; // Don't render buttons at all
  }

  // ✅ Check if feedback already submitted
  if (msg.feedbackSubmitted) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-500">
        {msg.feedback === "positive" ? (
          <span className="flex items-center gap-1 text-green-600">
            <FiThumbsUp size={16} /> Feedback submitted
          </span>
        ) : msg.feedback === "negative" ? (
          <span className="flex items-center gap-1 text-red-600">
            <FiThumbsDown size={16} /> Feedback submitted
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <>
      {/* Thumbs Up */}
      <button
        onClick={() => {
          handleFeedback("yes", msg, setInput, handleSend, () => {
            msg.feedback = "positive";
            msg.feedbackSubmitted = true;
            setConversationsData([...conversationsData]);
          });
        }}
        className={`transition ${
          msg.feedback === "positive"
            ? "text-green-600"
            : "hover:text-green-600"
        }`}
        title="Positive feedback"
        disabled={msg.feedbackSubmitted}
      >
        <FiThumbsUp size={20} />
      </button>

      {/* Thumbs Down */}
      <button
        onClick={() => {
          handleFeedback("no", msg, setInput, handleSend, () => {
            msg.feedback = "negative";
            msg.feedbackSubmitted = true;
            setConversationsData([...conversationsData]);
          });
        }}
        className={`transition ${
          msg.feedback === "negative"
            ? "text-red-600"
            : "hover:text-red-600"
        }`}
        title="Negative feedback"
        disabled={msg.feedbackSubmitted}
      >
        <FiThumbsDown size={20} />
      </button>
    </>
  );
};

export default FeedbackButtons;