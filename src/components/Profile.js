import React from "react";
import profile from "../assets/profile.jpeg"; // Add your profile image in src/assets

export default function Profile() {
  return (
    <div className="profile">
      <img src={profile} alt="Profile" className="profile-img" />
      <h1>Pratyaksha Shetty</h1>
      <p>
        Hello! I am a Full Stack Developer and passionate about building web applications.
        I enjoy coding in React, exploring new technologies, and creating projects that solve real problems.
      </p>
    </div>
  );
}
