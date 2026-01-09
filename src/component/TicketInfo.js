import React, { useState } from 'react';

const TicketInfo = ({ result, image, children, count, tickets = [] }) => {
  const [showDetails, setShowDetails] = useState(false);

  const handleClick = () => {
    setShowDetails(prev => !prev);
  };

  return (
    <div className={`ticket-info ${result}`} onClick={handleClick} style={{ cursor: 'pointer' }}>
      <img src={image} alt={`${result} status icon`} className="status-image" />
      {children}
      <p className="ticket-count">{count}</p>

      {showDetails && (
        <div className="ticket-details">
          <p>Details for {result} tickets:</p>
          <ul>
            {tickets.map(ticket => (
              <li key={ticket.id}>{ticket.title}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TicketInfo;




