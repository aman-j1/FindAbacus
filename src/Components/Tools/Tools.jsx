import React from "react";
import './Tools.css'
import {Link} from 'react-router'

const Tools = () => {
  const toolBox = [
    {
      itemIcon: "⏱️",
      itemTitle: "Stopwatch",
      itemDescription:
        "Professional stopwatch with analog watch display, lap timing, and keyboard shortcuts. Perfect for sports timing, workouts, and productivity tracking.",
      itemButtonText: "Use Stopwatch",
      itemButtonURL: "/stopwatch",
    },
    {
      itemIcon: "⏰",
      itemTitle: "Timer",
      itemDescription:
        "Smart countdown timer with analog display, preset options, and alarm notifications. Ideal for cooking, workouts, study sessions, and productivity.",
      itemButtonText: "Use Timer",
      itemButtonURL: "/timer",
    },
    
    {
      itemIcon: "🧮",
      itemTitle: "Advanced Calculator",
      itemDescription:
        "Scientific calculator with trigonometric functions (sin, cos, tan), logarithms, exponents, and complex expression parsing. Supports parentheses and order of operations.",
      itemButtonText: "Use Calculator",
      itemButtonURL: "/calculator",
    },
    {
      itemIcon: "🎨",
      itemTitle: "Color Picker",
      itemDescription:
        "Interactive color picker with HEX, RGB, and HSL formats. Generate color palettes, save color history, and copy codes to clipboard for design projects.",
      itemButtonText: "Use Color Picker",
      itemButtonURL: "/color-picker",
    },
    {
      itemIcon: "🔐",
      itemTitle: "Password Generator",
      itemDescription:
        "Create strong, secure passwords with customizable length and character sets. Includes password strength meter and history. Exclude similar/ambiguous characters for clarity.",
      itemButtonText: "Use Generator",
      itemButtonURL: "/password-generator",
    },
    {
      itemIcon: "📱",
      itemTitle: "QR Code Generator",
      itemDescription:
        "Create custom QR codes for URLs, text, WiFi, email, phone, and SMS. Customize colors, size, error correction level, and download as PNG or SVG.",
      itemButtonText: "Use Generator",
      itemButtonURL: "/qr-code-generator",
    }
];

  return (
    <>
      <section id="tools" className="tools-section">
        <div className="container">
          <h2>Our Tools</h2>
          <div className="tools-grid">
            {toolBox.map((item, idx) => (
              <div className="tool-card glass" data-tool="encoder" key={idx}>
                <div className="tool-icon">{item.itemIcon}</div>
                <h3>{item.itemTitle}</h3>
                <p>
                  {item.itemDescription}
                </p>
                <div className="tool-actions">
                  <Link className="tool-btn" to={item.itemButtonURL}>
                    {item.itemButtonText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Tools;
