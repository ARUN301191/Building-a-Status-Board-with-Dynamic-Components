import React, { useState } from 'react';
import TicketInfo from './TicketInfo';
import completedImage from '../images/completed.jpg';
import inProgressImage from '../images/in-progress.jpg';
import failedImage from '../images/failed.png';

const StatusBoard = () => {

  const [tickets, setTickets] = useState({
    completed: [],
    'in-progress': [],
    failed: [],
  });


  const addTicket = (status) => {
    const newTicket = {
      id: Date.now(), 
      title: `Ticket #${tickets[status].length + 1}`
    };

    setTickets(prev => ({
      ...prev,
      [status]: [...prev[status], newTicket]
    }));
  };

  const statuses = [
    { result: 'completed', image: completedImage, label: 'Tickets Completed' },
    { result: 'in-progress', image: inProgressImage, label: 'Tickets In Progress' },
    { result: 'failed', image: failedImage, label: 'Tickets Failed' },
  ];

  return (
    <div>
      <div className="status-board">
        {statuses.map(({ result, image, label }) => (
          <TicketInfo
            key={result}
            result={result}
            image={image}
            count={tickets[result].length}
            tickets={tickets[result]}
          >
            <p>{label}</p>
          </TicketInfo>
        ))}
      </div>

   <div className="add-ticket-buttons">
  {statuses.map(({ result, label }) => (
    <button key={result} className={result} onClick={() => addTicket(result)}>
      Add {label.slice(8)}
    </button>
  ))}
</div>

    </div>
  );
};

export default StatusBoard;

