import React from "react";

const TakComponents = () => {

  const openRandomWebsite = () => {
    const websites = [
      "https://www.google.com",
      "https://www.wikipedia.org",
      "https://www.github.com",
      "https://www.youtube.com",
      "https://www.stackoverflow.com"
    ];

    const randomIndex = Math.floor(Math.random() * websites.length);
    const randomSite = websites[randomIndex];

    window.open(randomSite, "_blank");
  };

  return (
    <>
      <div className="card" style={{ width: "18rem" }}>
        <img
          src="https://via.placeholder.com/300"
          className="card-img-top"
          alt="card"
        />

        <div className="card-body">
          <h5 className="card-title">Random Website</h5>

          <p className="card-text">
            Click the button to open a random website.
          </p>

          <button className="btn btn-primary" onClick={openRandomWebsite}>
            Go Somewhere
          </button>
        </div>
      </div>
    </>
  );
};

export default TakComponents;