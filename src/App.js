import React from "react";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Blog from "./components/Blog";
import "./App.css";

export default function App() {
  return (
    <div>
      <Navbar />
      <div id="home">
        <Profile />
      </div>
      <div id="portfolio">
        <Portfolio />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <div id="blog">
      <Blog/>
      </div>
    </div>
  );
}
