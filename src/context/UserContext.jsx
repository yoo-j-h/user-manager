import React, { createContext, useContext, useState } from "react";

const UsersContext = createContext(null);

export const UsersProvider = ({ children }) => {

  const [users, setUsers] = useState([]);


  const addUser = (user) => {
    setUsers((prev) => [
      ...prev,
      { ...user, id: Date.now() }, 
    ]);
  };


  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const getUserById = (id) => {
    return users.find((u) => u.id === Number(id));
  };

  return (
    <UsersContext.Provider value={{ users, addUser, deleteUser, getUserById }}>
      {children}
    </UsersContext.Provider>
  );
};

export const useUsers = () => useContext(UsersContext);
