import { useEffect, useState } from "react";

export default function HeroTitle() {
  const fullText = "Luxury Living Redefined";

  const [text, setText] = useState("");
  const [start, setStart] = useState(true);

  useEffect(() => {
    if (!start) return;

    let i = 0;

    const interval = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;

      if (i > fullText.length) {
        clearInterval(interval);

        // pause then restart
        setTimeout(() => {
          setText("");
          setStart(false); // reset trigger
          setTimeout(() => setStart(true), 100);
        }, 1500);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [start]);

  return (
    <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-white">
      {text}
      <span className="text-yellow-400 animate-pulse">|</span>
    </h1>
  );
}