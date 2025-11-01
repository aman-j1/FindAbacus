import React, { useState, useRef, useEffect } from "react";
import './StopWatch.css';

const Stopwatch = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0); // in milliseconds
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);

  // --- Load laps from localStorage on mount ---
  useEffect(() => {
    const savedLaps = localStorage.getItem("stopwatchLaps");
    if (savedLaps) {
      setLaps(JSON.parse(savedLaps));
    }
  }, []);

  // --- Save laps to localStorage whenever they change ---
  useEffect(() => {
    localStorage.setItem("stopwatchLaps", JSON.stringify(laps));
  }, [laps]);

  // Format time as HH:MM:SS
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(
      2,
      "0"
    )}:${String(s).padStart(2, "0")}`;
  };

  // Start Stopwatch
  const startStopwatch = () => {
    if (!isRunning) {
      setIsRunning(true);
      startTimeRef.current = Date.now() - elapsedTime;
      intervalRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 100);
    }
  };

  // Stop Stopwatch
  const stopStopwatch = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  // Reset Stopwatch
  const resetStopwatch = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setElapsedTime(0);
    setLaps([]);
    localStorage.removeItem("stopwatchLaps");
    updateWatchHands(0);
  };

  // Record Lap
  const recordLap = () => {
    if (elapsedTime > 0) {
      setLaps((prev) => [...prev, elapsedTime]);
    }
  };

  // Update analog hands
  const updateWatchHands = (ms) => {
    const totalSeconds = ms / 1000;
    const hours = (totalSeconds / 3600) % 12;
    const minutes = (totalSeconds / 60) % 60;
    const seconds = totalSeconds % 60;

    const hourDeg = (hours / 12) * 360;
    const minuteDeg = (minutes / 60) * 360;
    const secondDeg = (seconds / 60) * 360;

    const hourHand = document.getElementById("hour-hand");
    const minuteHand = document.getElementById("minute-hand");
    const secondHand = document.getElementById("second-hand");

    if (hourHand) hourHand.style.transform = `rotate(${hourDeg}deg)`;
    if (minuteHand) minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
    if (secondHand) secondHand.style.transform = `rotate(${secondDeg}deg)`;
  };

  // Update hands every tick
  useEffect(() => {
    updateWatchHands(elapsedTime);
  }, [elapsedTime]);

  // Cleanup
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section className="tool-section">
      <div className="container">
        <div className="tool-container glass">
          <div className="tool-header">
            <h2>Stopwatch</h2>
            <p>Start, stop, reset, and record lap times with precision</p>
          </div>

          {/* Round Watch Design */}
          <div className="watch-container">
            <div className="watch-face">
              <div className="watch-center"></div>
              <div className="watch-hand hour-hand" id="hour-hand"></div>
              <div className="watch-hand minute-hand" id="minute-hand"></div>
              <div className="watch-hand second-hand" id="second-hand"></div>

              {/* Watch numbers */}
              <div
                className="watch-number"
                style={{ top: "10px", left: "50%", transform: "translateX(-50%)" }}
              >
                12
              </div>
              <div
                className="watch-number"
                style={{ top: "50%", right: "10px", transform: "translateY(-50%)" }}
              >
                3
              </div>
              <div
                className="watch-number"
                style={{ bottom: "10px", left: "50%", transform: "translateX(-50%)" }}
              >
                6
              </div>
              <div
                className="watch-number"
                style={{ top: "50%", left: "10px", transform: "translateY(-50%)" }}
              >
                9
              </div>

              {/* Digital display */}
              <div className="digital-display" id="stopwatch-display">
                {formatTime(elapsedTime)}
              </div>
            </div>

            <div className="watch-controls">
              {!isRunning ? (
                <button
                  className="control-btn start-btn"
                  id="start-stopwatch"
                  onClick={startStopwatch}
                >
                  <span className="btn-icon">▶</span>
                  <span>Start</span>
                </button>
              ) : (
                <button
                  className="control-btn stop-btn"
                  id="stop-stopwatch"
                  onClick={stopStopwatch}
                >
                  <span className="btn-icon">⏸</span>
                  <span>Stop</span>
                </button>
              )}

              <button
                className="control-btn reset-btn"
                id="reset-stopwatch"
                onClick={resetStopwatch}
              >
                <span className="btn-icon">⏹</span>
                <span>Reset</span>
              </button>

              <button
                className="control-btn lap-btn"
                id="lap-stopwatch"
                onClick={recordLap}
                disabled={!isRunning}
              >
                <span className="btn-icon">⏱</span>
                <span>Lap</span>
              </button>
            </div>

            <div className="lap-times" id="lap-times">
              <h3>Lap Times</h3>
              <div className="lap-list" id="lap-list">
                {laps.length === 0 ? (
                  <p style={{ opacity: 0.6 }}>No laps recorded yet</p>
                ) : (
                  laps.map((lap, index) => (
                    <div key={index} className="lap-item">
                      <span>Lap {index + 1}</span>
                      <span>{formatTime(lap)}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stopwatch;
