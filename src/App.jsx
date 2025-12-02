import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UserList from "./pages/UserList";
import UserDetail from "./pages/UserDetail";
import UserRegistration from "./pages/UserRegistration";
import NotFound from "./pages/NotFound";
import { UsersProvider } from "./context/UserContext";

function App() {
  return (
    <BrowserRouter>
      <UsersProvider>

          <h1>User Manager</h1>
  
        <main>
          <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/user" element={<UserRegistration />} />
            <Route path="/user/:id" element={<UserDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </UsersProvider>
    </BrowserRouter>
  );
}

export default App;
