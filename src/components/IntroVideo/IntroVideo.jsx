import { useRef } from "react";
import "./IntroVideo.css";

import introVideo from "../../assets/videos/intro.mp4";

function IntroVideo({ onFinish }) {

  const videoRef = useRef(null);

  const skipIntro = () => {
    onFinish();
  };

  return (
    <section className="intro-video">

      <video
        ref={videoRef}
        className="intro-player"
        autoPlay
        muted
        playsInline
        onEnded={onFinish}
      >
        <source src={introVideo} type="video/mp4" />
      </video>

      <button
        className="skip-btn"
        onClick={skipIntro}
      >
        Skip Intro
      </button>

    </section>
  );
}

export default IntroVideo;