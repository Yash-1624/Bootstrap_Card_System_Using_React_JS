import React from "react";
import Posts from "./Components/Posts";
import './App.css';

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="/">
            My Blog
          </a>
        </div>
      </nav>

      {/* Posts Section */}
      <Posts />
    </div>
  );
}

export default App;
