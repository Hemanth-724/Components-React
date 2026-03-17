import React from "react";

const CardTwo = () => {
  return (
    <div className="card text-dark green bg-white" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">Second Card</h5>

        <p className="card-text">
          This is Second card.
        </p>

        <button className="btn btn-warning">
          Explore
        </button>
      </div>
    </div>
  );
};

export default CardTwo;