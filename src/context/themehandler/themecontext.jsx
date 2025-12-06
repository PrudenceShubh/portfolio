import React, { createContext, useState, useEffect } from 'react';

export const Themecontext = createContext();

export const ThemeProvider = ({ children }) => {

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme : "light";
  });
  const handletheme = () => {
    setTheme((prev) => {
      const newTheme = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme); // save to localStorage
      return newTheme;
    });
  };


  useEffect(() => {
    document.body.classList.toggle("light", theme === "light");
    document.body.style.backgroundColor = theme === "dark" ? "#090909" : "#ffffff";
    document.body.style.color = theme === "dark" ? "#ffffff" : "#000000";
  }, [theme]);

  return (
    <Themecontext.Provider value={{ theme, handletheme }}>
      {children}
    </Themecontext.Provider>
  );
};


