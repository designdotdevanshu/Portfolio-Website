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
    <main className="page">
      <header className="site-header">
        <a className="wordmark" href="mailto:design.devanshu@gmail.com">
          Devanshu
        </a>
      </header>

      <section className="launch" aria-labelledby="launch-title">
        <p className="section-label">Portfolio launch · January 10, 2027</p>
        <h1 id="launch-title">Selected work, in one place.</h1>
        <p className="launch-copy">
          A new portfolio is taking shape, with projects and notes on the
          process. It will be available January 10, 2027.
        </p>

        <div
          className="countdown"
          role="timer"
          aria-label={`Time until launch: ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds`}
        >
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

      <footer className="site-footer">
        <span>Get in touch</span>
        <nav aria-label="Contact and social links">
          <a href="mailto:design.devanshu@gmail.com">Email</a>
          <a
            href="https://github.com/designdotdevanshu/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/designdotdevanshu/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </footer>
    </main>
  );
}

export default App;
