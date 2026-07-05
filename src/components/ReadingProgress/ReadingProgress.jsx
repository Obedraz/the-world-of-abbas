import { useEffect, useState } from "react";
import "./ReadingProgress.css";

function ReadingProgress() {

  const [progress, setProgress] = useState(0);

  useEffect(() => {

    const handleScroll = () => {

      const scrollTop = window.scrollY;

      const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const percent = (scrollTop / docHeight) * 100;

      setProgress(percent);

    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <div className="progress-container">

      <div
        className="progress-bar"
        style={{ width: `${progress}%` }}
      ></div>

    </div>

  );

}

export default ReadingProgress;