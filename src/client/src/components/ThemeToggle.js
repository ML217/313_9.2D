import React, { useState } from 'react';

function ThemeToggle({ theme, setTheme }) {
  const handleChange = (e) => {
    setTheme(e.target.value);
    document.body.className = e.target.value; 
  };

  return (
    <div>
      <h1>Theme Toggle Page</h1>
      <select onChange={handleChange} value={theme}>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  );
}

export default ThemeToggle;