import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Todos from "./pages/Todos";
import "./App.css";

function App() {
  const { user } = useAuth();

  return (
    <div className="App">
      <Navbar />
      <div className="container">
        <Routes>
          <Route
            path="/"
            element={user ? <Todos /> : <Navigate to="/login" />}
          />
          <Route
            path="/login"
            element={!user ? <Login /> : <Navigate to="/" />}
          />
          <Route
            path="/register"
            element={!user ? <Register /> : <Navigate to="/" />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;