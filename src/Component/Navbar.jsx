import React, { useContext } from "react";
import { AppContext } from "../Context/ThemeContext";

const Navbar = () => {
  const { totalLikes } = useContext(AppContext);

  return (
    <nav
      style={{
        padding: "15px",
        background: "linear-gradient(45deg, #8a52aa, #dd2a36, #f2b91c)",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>SosmedGram</h2>
      <div>
        <span>❤️ Total Likes App: {totalLikes}</span>
      </div>
    </nav>
  );
};

export default Navbar;
