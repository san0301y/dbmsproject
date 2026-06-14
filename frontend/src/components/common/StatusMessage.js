import React from 'react';

const StatusMessage = ({ message }) => {
  if (!message) return null;

  const isSuccess = message.includes('\u2705');
  return (
    <div className={`message ${isSuccess ? 'success' : 'error'}`}>
      {message}
    </div>
  );
};

export default StatusMessage;
