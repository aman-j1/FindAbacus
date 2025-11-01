import React from "react";
import './Hero.css'

const Hero = ({ page }) => {
  return (
    <>
     {page === "home" && (
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Free Online Tools for Everyone</h1>
          <p>
            Professional-grade tools for work, study, and daily life. No
            registration required.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">15+</span>
              <span className="stat-label">Tools</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Free</span>
            </div>
            <div className="stat">
              <span className="stat-number">No Ads</span>
              <span className="stat-label">Clean</span>
            </div>
          </div>
        </div>
      </section>
     )}

     {page === "qr-generator" && (
      <section class="hero qrHero" style={{background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)", position: "relative"}}>
            <div class="hero-content">
                <h1>📱 QR Code Generator</h1>
                <p>Create QR codes for URLs, text, contact info, WiFi, and more. Download as PNG or SVG.</p>
            </div>
        </section>
     )}

     {page === "calculator" && (
      <section class="hero">
            <div class="hero-content">
                <h1>🧮 Advanced Calculator</h1>
                <p>Scientific calculator with math functions. Calculate sin, cos, tan, log, sqrt and solve complex expressions.</p>
            </div>
        </section>
     )}

     {page === "color-picker" && (
      <section class="hero">
            <div class="hero-content">
                <h1>🎨 Color Picker</h1>
                <p>Get HEX, RGB, HSL color codes instantly. Perfect for web design and graphic design.</p>
            </div>
        </section>
     )}
     {page === "timer" && (
     <section class="hero">
            <div class="hero-content">
                <h1>⏰ Free Online Timer</h1>
                <p>Countdown timer with alarm. Perfect for cooking, workouts, productivity, and time management.</p>
            </div>
        </section>
     )}
     {page === "stopwatch" && (
      <section class="hero">
            <div class="hero-content">
                <h1>⏱️ Free Online Stopwatch</h1>
                <p>Precise time measurement with lap times. Perfect for workouts, cooking, sports timing, and productivity.</p>
            </div>
        </section>
     )}
    </>
  );
};

export default Hero;
