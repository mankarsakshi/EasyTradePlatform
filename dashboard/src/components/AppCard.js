import React from "react";
import "./AppCard.css";

const AppCard = ({ icon, title, description, buttonText }) => {
  return (
    <div className="app-card">

      <div className="app-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <button className="app-btn">
        {buttonText}
      </button>

    </div>
  );
};

export default AppCard;