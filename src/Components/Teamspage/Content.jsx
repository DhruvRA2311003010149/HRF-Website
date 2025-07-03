import React from "react";

function Content() {
  return (
    <>
      <div className="h-300 w-full bg-#FFFFFF mt-25">
        <div className="font-extrabold text-4xl text-gray-600">
          <h1>Our Team</h1>
        </div>

        <div className="h-100 border-gray-400 border-2 flex items-center justify-center ">
          <div className="h-80 border-2 border-gray-400 w-80 mr-80">

          </div>

          <div className="h-80 border-2 border-gray-400 w-80">

          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="text-2xl font-bold text-gray-600 mr-140">
            <h1>Founder</h1>
          </div>

          <div className="text-2xl font-bold text-gray-600">
            <h1>Co-Founder</h1>
          </div>
        </div>
      </div>
    </>
  );
}

export default Content;
