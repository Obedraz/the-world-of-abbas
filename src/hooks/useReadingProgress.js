import { useEffect } from "react";

function useReadingProgress(slug) {

  useEffect(() => {

    const saved = localStorage.getItem(`reading-${slug}`);

    if (saved) {
      window.scrollTo({
        top: Number(saved),
        behavior: "instant"
      });
    }

    const saveScroll = () => {
      localStorage.setItem(
        `reading-${slug}`,
        window.scrollY
      );
    };

    window.addEventListener("scroll", saveScroll);

    return () => {
      window.removeEventListener("scroll", saveScroll);
    };

  }, [slug]);

}

export default useReadingProgress;