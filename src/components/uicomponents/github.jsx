import React from "react";
import { GitHubCalendar } from "react-github-calendar";

const Github = () => {
  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-full max-w-[1200px]">
        <GitHubCalendar
          username="PrudenceShubh"
          className="github-calendar"
        />
      </div>
    </div>
  );
};

export default Github;
