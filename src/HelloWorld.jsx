import React from 'react';
import './HelloWorld.css';

const HelloWorld = () => {
  return (
    <div className="hello-container">
      <div className="hello-content">
        <h1>Hello, World! 🌍</h1>
        <p>Welcome to my beautiful React application. This is a modern, responsive page with smooth animations and a clean design.</p>
        <p>Feel free to explore and customize it to your needs!</p>
        <a href="#" className="button">Get Started</a>
      </div>
    </div>
  );
};

export default HelloWorld;
