import React, { useState, useEffect } from "react";
import "./ColorPicker.css";
const ColorPickerTool = () => {
  const [color, setColor] = useState("#ff0000");
  const [palette, setPalette] = useState([]);
  const [history, setHistory] = useState([]);

  // --- Convert HEX to RGB ---
  const hexToRgb = (hex) => {
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return { r, g, b };
  };

  // --- Convert RGB to HSL ---
  const rgbToHsl = (r, g, b) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l;
    l = (max + min) / 2;
    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
        default:
          break;
      }
      h /= 6;
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  };

  // --- Generate Palette (Light/Dark variations) ---
  const generatePalette = (hex) => {
    const { r, g, b } = hexToRgb(hex);
    const adjust = (val, amt) => Math.min(255, Math.max(0, val + amt));
    const variations = [
      {
        label: "Lighter",
        color: `rgb(${adjust(r, 60)}, ${adjust(g, 60)}, ${adjust(b, 60)})`,
      },
      {
        label: "Light",
        color: `rgb(${adjust(r, 30)}, ${adjust(g, 30)}, ${adjust(b, 30)})`,
      },
      { label: "Base", color: `rgb(${r}, ${g}, ${b})` },
      {
        label: "Dark",
        color: `rgb(${adjust(r, -30)}, ${adjust(g, -30)}, ${adjust(b, -30)})`,
      },
      {
        label: "Darker",
        color: `rgb(${adjust(r, -60)}, ${adjust(g, -60)}, ${adjust(b, -60)})`,
      },
    ];
    setPalette(variations);
  };

  // --- Copy to clipboard ---
  const copyToClipboard = (id) => {
    const input = document.getElementById(id);
    input.select();
    document.execCommand("copy");
  };

  // --- Load history from localStorage on mount ---
  useEffect(() => {
    const saved = localStorage.getItem("recentColors");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  // --- Whenever color changes ---
  useEffect(() => {
    generatePalette(color);

    // Update color history (avoid duplicates, keep max 8)
    setHistory((prev) => {
      const updated = [color, ...prev.filter((c) => c !== color)];
      const trimmed = updated.slice(0, 8);
      localStorage.setItem("recentColors", JSON.stringify(trimmed)); // Save to localStorage
      return trimmed;
    });
  }, [color]);

  const { r, g, b } = hexToRgb(color);
  const { h, s, l } = rgbToHsl(r, g, b);

  return (
    <div className="tool-section">
      <div class="container">
        <div className="tool-container glass">
          <div className="tool-header">
            <h2>Color Picker Tool</h2>
            <p>Pick colors and get instant color codes in multiple formats</p>
          </div>

          <div className="color-picker-container">
            {/* Color Picker */}
            <div className="color-picker-section">
              <label htmlFor="color-input">Choose a Color:</label>
              <div className="color-input-wrapper">
                <input
                  type="color"
                  id="color-input"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                />
                <span
                  className="color-preview"
                  id="color-preview"
                  style={{ backgroundColor: color }}
                ></span>
              </div>
            </div>

            {/* Color Codes */}
            <div className="color-codes-section">
              <h3>Color Codes</h3>
              <div className="color-code-grid">
                <div className="color-code-item">
                  <label>HEX:</label>
                  <div className="code-wrapper">
                    <input
                      type="text"
                      id="hex-code"
                      readOnly
                      value={color.toUpperCase()}
                    />
                    <button
                      className="copy-btn"
                      onClick={() => copyToClipboard("hex-code")}
                    >
                      📋
                    </button>
                  </div>
                </div>

                <div className="color-code-item">
                  <label>RGB:</label>
                  <div className="code-wrapper">
                    <input
                      type="text"
                      id="rgb-code"
                      readOnly
                      value={`rgb(${r}, ${g}, ${b})`}
                    />
                    <button
                      className="copy-btn"
                      onClick={() => copyToClipboard("rgb-code")}
                    >
                      📋
                    </button>
                  </div>
                </div>

                <div className="color-code-item">
                  <label>HSL:</label>
                  <div className="code-wrapper">
                    <input
                      type="text"
                      id="hsl-code"
                      readOnly
                      value={`hsl(${h}, ${s}%, ${l}%)`}
                    />
                    <button
                      className="copy-btn"
                      onClick={() => copyToClipboard("hsl-code")}
                    >
                      📋
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Palette Section */}
            <div className="color-palette-section">
              <h3>Color Palette</h3>
              <div className="palette-grid" id="color-palette">
                {palette.map((p, index) => (
                  <div
                    key={index}
                    className="palette-color"
                    title={`${color} - ${p.label}`}
                    style={{ backgroundColor: p.color }}
                  ></div>
                ))}
              </div>
            </div>

            {/* History Section */}
            <div className="color-history-section">
              <h3>Recent Colors</h3>
              <div className="history-grid" id="color-history">
                {history.map((h, index) => (
                  <div
                    key={index}
                    className="palette-color"
                    style={{ backgroundColor: h }}
                    onClick={() => setColor(h)}
                    title={h}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPickerTool;
