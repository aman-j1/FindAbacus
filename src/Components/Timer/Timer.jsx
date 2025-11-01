import React, { useState, useRef, useEffect } from "react";
import './Timer.css';

const CountdownTimer = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [remainingTime, setRemainingTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const initialTotal = useRef(0);

  // Watch hand rotation updates
  const updateWatchHands = (timeLeft, total) => {
    const totalTime = total > 0 ? total : 1;
    const elapsedRatio = 1 - timeLeft / totalTime;

    const secondRotation = elapsedRatio * 360; // 60s = 360°
    const minuteRotation = elapsedRatio * 360 * (1 / 60); // 1 full rotation = 60 mins
    const hourRotation = elapsedRatio * 360 * (1 / 3600); // 1 full rotation = 12h

    const secondHand = document.getElementById("timer-second-hand");
    const minuteHand = document.getElementById("timer-minute-hand");
    const hourHand = document.getElementById("timer-hour-hand");

    if (secondHand)
      secondHand.style.transform = `rotate(${secondRotation}deg)`;
    if (minuteHand)
      minuteHand.style.transform = `rotate(${minuteRotation * 60}deg)`;
    if (hourHand)
      hourHand.style.transform = `rotate(${hourRotation * 3600}deg)`;
  };

  const startTimer = () => {
    const total = hours * 3600 + minutes * 60 + seconds;
    if (total <= 0) return;

    if (!isRunning) {
      initialTotal.current = total;
      setRemainingTime(total);
      setIsRunning(true);
    }
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setRemainingTime(0);
    updateWatchHands(0, 1);
  };

  const playAlarm = () => {
    const audio = new Audio(
      "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
    );
    audio.play();
  };

  const handlePreset = (min) => {
    pauseTimer();
    setHours(0);
    setMinutes(min);
    setSeconds(0);
    setRemainingTime(min * 60);
    initialTotal.current = min * 60;
  };

  const formatTime = (totalSeconds) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(
      2,
      "0"
    )}:${String(s).padStart(2, "0")}`;
  };

  // Countdown effect
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setRemainingTime((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            playAlarm();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // Update watch hands dynamically
  useEffect(() => {
    if (initialTotal.current > 0)
      updateWatchHands(remainingTime, initialTotal.current);
  }, [remainingTime]);

  return (
    <section className="tool-section">
      <div className="container">
        <div className="tool-container glass">
          <div className="tool-header">
            <h2>Countdown Timer</h2>
            <p>Set custom timers with alarm notifications</p>
          </div>

          {/* Round Watch Design */}
          <div className="watch-container">
            <div className="watch-face">
              <div className="watch-center"></div>
              <div className="watch-hand hour-hand" id="timer-hour-hand"></div>
              <div
                className="watch-hand minute-hand"
                id="timer-minute-hand"
              ></div>
              <div
                className="watch-hand second-hand"
                id="timer-second-hand"
              ></div>

              {/* Watch numbers */}
              <div
                className="watch-number"
                style={{
                  top: "10px",
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
              >
                12
              </div>
              <div
                className="watch-number"
                style={{
                  top: "50%",
                  right: "10px",
                  transform: "translateY(-50%)",
                }}
              >
                3
              </div>
              <div
                className="watch-number"
                style={{
                  bottom: "10px",
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
              >
                6
              </div>
              <div
                className="watch-number"
                style={{
                  top: "50%",
                  left: "10px",
                  transform: "translateY(-50%)",
                }}
              >
                9
              </div>

              {/* Digital display */}
              <div className="digital-display" id="timer-display">
                {formatTime(remainingTime)}
              </div>
            </div>

            <div className="timer-controls">
              <div className="time-input-section">
                <h3>Set Timer</h3>
                <div className="time-inputs">
                  <div className="time-input-group">
                    <label htmlFor="hours">Hours</label>
                    <input
                      type="number"
                      id="hours"
                      min="0"
                      max="23"
                      value={hours}
                      onChange={(e) => setHours(Number(e.target.value))}
                    />
                  </div>
                  <div className="time-input-group">
                    <label htmlFor="minutes">Minutes</label>
                    <input
                      type="number"
                      id="minutes"
                      min="0"
                      max="59"
                      value={minutes}
                      onChange={(e) => setMinutes(Number(e.target.value))}
                    />
                  </div>
                  <div className="time-input-group">
                    <label htmlFor="seconds">Seconds</label>
                    <input
                      type="number"
                      id="seconds"
                      min="0"
                      max="59"
                      value={seconds}
                      onChange={(e) => setSeconds(Number(e.target.value))}
                    />
                  </div>
                </div>
              </div>

              <div className="watch-controls">
                {!isRunning ? (
                  <button
                    className="control-btn start-btn"
                    id="start-timer"
                    onClick={startTimer}
                  >
                    <span className="btn-icon">▶</span>
                    <span>Start</span>
                  </button>
                ) : (
                  <button
                    className="control-btn stop-btn"
                    id="stop-timer"
                    onClick={pauseTimer}
                  >
                    <span className="btn-icon">⏸</span>
                    <span>Pause</span>
                  </button>
                )}
                <button
                  className="control-btn reset-btn"
                  id="reset-timer"
                  onClick={resetTimer}
                >
                  <span className="btn-icon">⏹</span>
                  <span>Reset</span>
                </button>
              </div>

              <div className="preset-timers">
                <h3>Quick Presets</h3>
                <div className="preset-buttons">
                  {[1, 5, 10, 15, 30, 60].map((m) => (
                    <button
                      key={m}
                      className="preset-btn"
                      onClick={() => handlePreset(m)}
                    >
                      {m >= 60 ? `${m / 60} hour` : `${m} min`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountdownTimer;
