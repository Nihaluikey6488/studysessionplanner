import React, { useContext, useState } from 'react';
import Sessioncard from './Sessioncard';
import { SessionContext } from '../context/SessionContext';

const Sessionlist = () => {
  const { sessions } = useContext(SessionContext);
  const [filterSubject, setFilterSubject] = useState('all');

  const filteredSessions = filterSubject === 'all'
    ? sessions
    : sessions.filter(session => session.subject === filterSubject);

  return (
    <div className="w-full max-w-7xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Study Sessions</h2>

      {/* Filter Dropdown */}
      <div className="flex justify-center mb-6">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Filter by Subject:</label>
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Subjects</option>
            <option value="dsa">DSA</option>
            <option value="webdev">Web Dev</option>
            <option value="dbms">DBMS</option>
            <option value="os">OS</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      {sessions.length === 0 ? (
        <p className="text-center text-gray-500">No sessions added yet. Click "Add Session" to get started.</p>
      ) : filteredSessions.length === 0 ? (
        <p className="text-center text-gray-500">No sessions found for the selected subject.</p>
      ) : (
        <div className="flex flex-wrap gap-4 justify-center overflow-hidden">
          {filteredSessions.map((session) => (
            <Sessioncard key={session.id} session={session} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Sessionlist;
