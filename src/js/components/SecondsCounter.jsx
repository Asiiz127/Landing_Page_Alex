import React from "react";

const SecondsCounter = ({ seconds }) => {
  const s = String(seconds ?? 0).padStart(6, "0");

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="bg-dark text-white d-flex px-4 py-3 fs-2 rounded">
        <div className="px-3 border border-secondary border-2 mx-1 d-flex align-items-center justify-content-center">
          <i className="fa fa-clock-o" aria-hidden="true"></i>
        </div>
        <div className="px-3 border border-secondary border-2 mx-1 d-flex align-items-center justify-content-center">
          {s[0]}
        </div>
        <div className="px-3 border border-secondary border-2 mx-1 d-flex align-items-center justify-content-center">
          {s[1]}
        </div>
        <div className="px-3 border border-secondary border-2 mx-1 d-flex align-items-center justify-content-center">
          {s[2]}
        </div>
        <div className="px-3 border border-secondary border-2 mx-1 d-flex align-items-center justify-content-center">
          {s[3]}
        </div>
        <div className="px-3 border border-secondary border-2 mx-1 d-flex align-items-center justify-content-center">
          {s[4]}
        </div>
        <div className="px-3 border border-secondary border-2 mx-1 d-flex align-items-center justify-content-center">
          {s[5]}
        </div>
      </div>
    </div>
  );
};

export default SecondsCounter;
