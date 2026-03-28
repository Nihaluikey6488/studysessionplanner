import React, { useContext } from 'react';
import { SessionContext } from '../context/SessionContext';

const Sessioncard = ({ session }) => {
  const { deleteSession } = useContext(SessionContext);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-500';
      case 'medium':
        return 'text-orange-500';
      case 'low':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="w-80 bg-white shadow-lg rounded-lg p-4 flex-shrink-0">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{session.topic}</h3>
          <p className="text-gray-600">Subject: {session.subject}</p>
          <p className="text-gray-600">Duration: {session.duration} hours</p>
          <p className={`font-medium ${getPriorityColor(session.priority)}`}>
            Priority: {session.priority}
          </p>
          <p className="text-gray-600">Date: {session.date}</p>
        </div>
        <button
          onClick={() => deleteSession(session.id)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors ml-2"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Sessioncard;
