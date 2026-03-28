import { createContext, useState } from "react";

export const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
  const [sessions, setSessions] = useState([]);

  const addSession = (session) => {
    setSessions((prevSessions) => [
      ...prevSessions,
      { ...session, id: Date.now() },
    ]);
  };

  const deleteSession = (id) => {
    setSessions((prevSessions) =>
      prevSessions.filter((session) => session.id !== id)
    );
  };

  return (
    <SessionContext.Provider value={{ sessions, addSession, deleteSession }}>
      {children}
    </SessionContext.Provider>
  );
};
