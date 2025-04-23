import React, { useEffect } from "react";

export default function GoogleReviews() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js"; // correct script src
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="google-review-widget">
      <div
        className="elfsight-app-bf697a14-5c55-416c-a303-50087f0345fc"
        data-elfsight-app-lazy
      ></div>
    </div>
  );
}