import { useEffect, useState } from "react";
import "./App.css";

const launchDate = new Date(2027, 0, 10).getTime();

function getTimeLeft() {
  const difference = Math.max(launchDate - Date.now(), 0);

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function App() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const countdownUnits = [
    ["Days", timeLeft.days],
    ["Hours", timeLeft.hours],
    ["Minutes", timeLeft.minutes],
    ["Seconds", timeLeft.seconds],
  ];

  useEffect(() => {
    const intervalId = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <main className="wrapper">
      <p className="eyebrow">
        <span className="status-dot" aria-hidden="true" />
        Portfolio in progress
      </p>
      <h1>
        Good things take
        <br />
        <span className="heading-accent">a little time.</span>
      </h1>
      <p className="intro">
        I’m Devanshu, a frontend developer. I’m building a new home for my work
        and ideas, and it’ll be ready soon.
      </p>

      <section className="countdown" aria-label="Countdown to January 10, 2027">
        <p className="countdown-heading">Launching January 10, 2027</p>
        <div className="countdown-grid" aria-live="off">
          {countdownUnits.map(([label, value]) => (
            <div className="countdown-unit" key={label}>
              <span className="countdown-value">
                {String(value).padStart(2, "0")}
              </span>
              <span className="countdown-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="links">
        <a
          href="https://github.com/designdotdevanshu/"
          target="_blank"
          rel="noreferrer"
        >
          Explore my GitHub <span aria-hidden="true">↗</span>
        </a>
        <a href="mailto:design.devanshu@gmail.com">Get in touch</a>
      </div>
      <p className="social-links">
        Find me on{" "}
        <a
          href="https://www.linkedin.com/in/designdotdevanshu/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        ,{" "}
        <a
          href="https://twitter.com/design_devanshu/"
          target="_blank"
          rel="noreferrer"
        >
          Twitter
        </a>{" "}
        or{" "}
        <a
          href="https://instagram.com/designdotdevanshu/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram
        </a>
        .
      </p>
    </main>
  );
}

export default App;
