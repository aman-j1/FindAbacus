import React, { useState, useRef } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import "./QrCode.css"

const QRCodeGenerator = () => {
  const [activeType, setActiveType] = useState("text");
  const [qrData, setQrData] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [size, setSize] = useState(200);
  const [errorLevel, setErrorLevel] = useState("M");
  const [margin, setMargin] = useState(2);
  const [color, setColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");

  const canvasRef = useRef();

  const handleTabClick = (type) => {
    setActiveType(type);
    setQrData("");
    setQrValue("");
  };

  const getFormattedData = () => {
    switch (activeType) {
      case "url":
        return qrData.startsWith("http") ? qrData : `https://${qrData}`;
      case "email": {
        const email = document.getElementById("email-content").value.trim();
        const subject = document.getElementById("email-subject").value.trim();
        const body = document.getElementById("email-body").value.trim();
        return `mailto:${email}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
      }
      case "phone":
        return `tel:${qrData}`;
      case "wifi": {
        const ssid = document.getElementById("wifi-ssid").value.trim();
        const password = document.getElementById("wifi-password").value.trim();
        const security = document.getElementById("wifi-security").value;
        return `WIFI:T:${security};S:${ssid};P:${password};;`;
      }
      case "sms": {
        const number = document.getElementById("sms-number").value.trim();
        const message = document.getElementById("sms-message").value.trim();
        return `SMSTO:${number}:${message}`;
      }
      default:
        return qrData;
    }
  };

  const handleGenerate = () => {
    const formatted = getFormattedData();
    if (formatted.trim() !== "") {
      setQrValue(formatted);
    }
  };

  const handleDownloadPNG = () => {
    const canvas = canvasRef.current.querySelector("canvas");
    if (canvas) {
      const link = document.createElement("a");
      link.download = "qrcode.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };

  const handleDownloadSVG = () => {
    const svg = canvasRef.current.querySelector("svg");
    if (svg) {
      const serializer = new XMLSerializer();
      const source = serializer.serializeToString(svg);
      const blob = new Blob([source], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "qrcode.svg";
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <section className="tool-section">
      <div className="container">
        <div className="tool-container glass">
          <div className="tool-header">
            <h2>QR Code Generator</h2>
            <p>Create QR codes for any content with customizable options</p>
          </div>

          <div className="qr-generator-container">
            <div className="input-section">

            
            
            <div className="content-type-tabs">
              {["text", "url", "email", "phone", "wifi", "sms"].map((type) => (
                <button
                  key={type}
                  className={`content-tab ${
                    activeType === type ? "active" : ""
                  }`}
                  onClick={() => handleTabClick(type)}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>

           
            <div className="content-inputs">
              {/* TEXT */}
              {activeType === "text" && (
                <div className="input-group" id="text-input">
                  <label>Enter Text:</label>
                  <textarea
                    placeholder="Enter your text here..."
                    rows="4"
                    value={qrData}
                    onChange={(e) => setQrData(e.target.value)}
                  />
                </div>
              )}

              {/* URL */}
              {activeType === "url" && (
                <div className="input-group" id="url-input">
                  <label>Enter URL:</label>
                  <input
                    type="url"
                    placeholder="https://example.com"
                    value={qrData}
                    onChange={(e) => setQrData(e.target.value)}
                  />
                </div>
              )}

              {/* EMAIL */}
              {activeType === "email" && (
                <div className="input-group" id="email-input">
                  <label>Email:</label>
                  <input type="email" id="email-content" placeholder="example@email.com" />
                  <label>Subject (optional):</label>
                  <input type="text" id="email-subject" placeholder="Subject" />
                  <label>Body (optional):</label>
                  <textarea id="email-body" placeholder="Email body" rows="3"></textarea>
                </div>
              )}

              {/* PHONE */}
              {activeType === "phone" && (
                <div className="input-group" id="phone-input">
                  <label>Phone Number:</label>
                  <input
                    type="tel"
                    placeholder="+1234567890"
                    value={qrData}
                    onChange={(e) => setQrData(e.target.value)}
                  />
                </div>
              )}

              {/* WIFI */}
              {activeType === "wifi" && (
                <div className="input-group" id="wifi-input">
                  <label>SSID:</label>
                  <input type="text" id="wifi-ssid" placeholder="MyWiFiNetwork" />
                  <label>Password:</label>
                  <input type="text" id="wifi-password" placeholder="WiFi password" />
                  <label>Security:</label>
                  <select id="wifi-security">
                    <option value="WPA">WPA/WPA2</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">No Password</option>
                  </select>
                </div>
              )}

              {/* SMS */}
              {activeType === "sms" && (
                <div className="input-group" id="sms-input">
                  <label>Phone Number:</label>
                  <input type="tel" id="sms-number" placeholder="+1234567890" />
                  <label>Message:</label>
                  <textarea id="sms-message" placeholder="Your message here..." rows="3"></textarea>
                </div>
              )}
            </div>
</div>
            {/* Options */}
            <div className="options-section">
              <h3>QR Code Options</h3>
              <div className="options-grid">
                <div className="option-group">
                  <label>
                    Size: <span id="size-value">{size}</span>px
                  </label>
                  <input
                    type="range"
                    id="qr-size"
                    min="100"
                    max="500"
                    value={size}
                    onChange={(e) => setSize(parseInt(e.target.value))}
                  />
                </div>

                <div className="option-group">
                  <label>Error Correction:</label>
                  <select
                    id="qr-error-level"
                    value={errorLevel}
                    onChange={(e) => setErrorLevel(e.target.value)}
                  >
                    <option value="L">Low (7%)</option>
                    <option value="M">Medium (15%)</option>
                    <option value="Q">Quartile (25%)</option>
                    <option value="H">High (30%)</option>
                  </select>
                </div>

                <div className="option-group">
                  <label>Margin:</label>
                  <select
                    id="qr-margin"
                    value={margin}
                    onChange={(e) => setMargin(parseInt(e.target.value))}
                  >
                    <option value="0">None</option>
                    <option value="1">Small</option>
                    <option value="2">Medium</option>
                    <option value="3">Large</option>
                    <option value="4">Extra Large</option>
                  </select>
                </div>

                <div className="option-group">
                  <label>Color:</label>
                  <input
                    type="color"
                    id="qr-color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                  />
                </div>

                <div className="option-group">
                  <label>Background:</label>
                  <input
                    type="color"
                    id="qr-background"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <div className="generate-section">
              <button id="generate-qr" className="generate-btn" onClick={handleGenerate}>
                Generate QR Code
              </button>
            </div>

            {/* Result Section */}
            <div className="result-section">
              <h3>Generated QR Code</h3>
              <div className="qr-result" id="qr-result" ref={canvasRef}>
                {qrValue ? (
                  <QRCodeCanvas
                    value={qrValue}
                    size={size}
                    fgColor={color}
                    bgColor={bgColor}
                    level={errorLevel}
                    includeMargin={margin > 0}
                  />
                ) : (
                  <div className="placeholder">Please enter content to generate QR code</div>
                )}
              </div>

              {qrValue && (
                <div className="download-options" id="download-options">
                  <button className="download-btn" onClick={handleDownloadPNG}>
                    Download PNG
                  </button>
                  <button className="download-btn" onClick={handleDownloadSVG}>
                    Download SVG
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QRCodeGenerator;
