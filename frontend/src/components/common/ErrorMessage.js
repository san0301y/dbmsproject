import React from 'react';

const ErrorMessage = ({ title = 'Error', message, onRetry }) => (
  <div className="error">
    <h3>{title}</h3>
    <p>{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="retry-btn">
        Retry
      </button>
    )}
  </div>
);

export default ErrorMessage;
