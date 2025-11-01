import React, { useState, useEffect } from "react";
import './Pass.css'

const PasswordGenerator = () => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(false);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [strength, setStrength] = useState({
    label: "Weak",
    class: "weak",
    width: "30%",
  });
  const [history, setHistory] = useState([]);

  // Load empty history on mount (no pre-filled values)
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("passwordHistory") || "[]");
    setHistory(saved);
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("passwordHistory", JSON.stringify(history));
  }, [history]);

  // Character sets
  const CHAR_SETS = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*",
    similar: "0O1l",
    ambiguous: "{}[]()/\\'\"`~,;<>",
  };

  // Generate Password
  const generatePassword = () => {
    let chars = "";
    if (includeUppercase) chars += CHAR_SETS.upper;
    if (includeLowercase) chars += CHAR_SETS.lower;
    if (includeNumbers) chars += CHAR_SETS.numbers;
    if (includeSymbols) chars += CHAR_SETS.symbols;

    if (excludeSimilar)
      chars = chars
        .split("")
        .filter((ch) => !CHAR_SETS.similar.includes(ch))
        .join("");
    if (excludeAmbiguous)
      chars = chars
        .split("")
        .filter((ch) => !CHAR_SETS.ambiguous.includes(ch))
        .join("");

    if (!chars) {
      alert("Please select at least one character type!");
      return;
    }

    let newPassword = "";
    for (let i = 0; i < length; i++) {
      newPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(newPassword);
    evaluateStrength(newPassword);

    // Store to localStorage (keep max 10)
    const updated = [newPassword, ...history].slice(0, 10);
    setHistory(updated);
    localStorage.setItem("passwordHistory", JSON.stringify(updated));
  };

  // Evaluate Strength
  const evaluateStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    let strengthData = { label: "Weak", class: "weak", width: "30%" };
    if (score >= 4)
      strengthData = { label: "Strong", class: "strong", width: "100%" };
    else if (score === 3)
      strengthData = { label: "Medium", class: "medium", width: "60%" };
    else if (score <= 2)
      strengthData = { label: "Weak", class: "weak", width: "30%" };

    setStrength(strengthData);
  };

  // Copy password
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  // Remove one item from history
  const removeHistoryItem = (index) => {
    const updated = history.filter((_, i) => i !== index);
    setHistory(updated);
    localStorage.setItem("passwordHistory", JSON.stringify(updated));
  };

  // Auto-generate password when length or options change
  useEffect(() => {
    generatePassword();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    length,
    includeUppercase,
    includeLowercase,
    includeNumbers,
    includeSymbols,
    excludeSimilar,
    excludeAmbiguous,
  ]);

  return (
    <section className="tool-section">
      <div className="container">
        <div className="tool-container glass">
          <div className="tool-header">
            <h2>Password Generator</h2>
            <p>Create strong, secure passwords with customizable options</p>
          </div>

          <div className="password-generator-container">
            {/* Password Output */}
            <div className="password-output-section">
              <label htmlFor="password-output">Generated Password:</label>
              <div className="output-wrapper">
                <input
                  type="text"
                  id="password-output"
                  value={password}
                  readOnly
                />
                <button
                  id="copy-password"
                  className="copy-btn"
                  onClick={() => copyToClipboard(password)}
                >
                  📋
                </button>
                <button
                  id="regenerate-password"
                  className="regenerate-btn"
                  onClick={generatePassword}
                >
                  🔄
                </button>
              </div>
            </div>

            {/* Password Options */}
            <div className="password-options-section">
              <h3>Password Options</h3>

              <div className="option-group">
                <label htmlFor="password-length">
                  Length: <span id="length-value">{length}</span>
                </label>
                <input
                  type="range"
                  id="password-length"
                  min="4"
                  max="128"
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                />
              </div>

              <div className="option-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    id="include-uppercase"
                    checked={includeUppercase}
                    onChange={(e) => setIncludeUppercase(e.target.checked)}
                  />
                  <span>Uppercase Letters (A-Z)</span>
                </label>
              </div>

              <div className="option-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    id="include-lowercase"
                    checked={includeLowercase}
                    onChange={(e) => setIncludeLowercase(e.target.checked)}
                  />
                  <span>Lowercase Letters (a-z)</span>
                </label>
              </div>

              <div className="option-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    id="include-numbers"
                    checked={includeNumbers}
                    onChange={(e) => setIncludeNumbers(e.target.checked)}
                  />
                  <span>Numbers (0-9)</span>
                </label>
              </div>

              <div className="option-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    id="include-symbols"
                    checked={includeSymbols}
                    onChange={(e) => setIncludeSymbols(e.target.checked)}
                  />
                  <span>Symbols (!@#$%^&*)</span>
                </label>
              </div>

              <div className="option-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    id="exclude-similar"
                    checked={excludeSimilar}
                    onChange={(e) => setExcludeSimilar(e.target.checked)}
                  />
                  <span>Exclude Similar Characters (0, O, l, 1)</span>
                </label>
              </div>

              <div className="option-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    id="exclude-ambiguous"
                    checked={excludeAmbiguous}
                    onChange={(e) => setExcludeAmbiguous(e.target.checked)}
                  />
                  <span>
                    {"Exclude Ambiguous Characters ({}[]()/\\'\"`~,;<> )"}
                  </span>
                </label>
              </div>
            </div>

            {/* Password Strength */}
            <div className="password-strength-section">
              <h3>Password Strength</h3>
              <div className="strength-meter">
                <div
                  className={`strength-bar ${strength.class}`}
                  id="strength-bar"
                  style={{ width: strength.width }}
                ></div>
              </div>
              <div
                className={`strength-text ${strength.class}`}
                id="strength-text"
              >
                {strength.label}
              </div>
            </div>

            {/* Password History */}
            <div className="password-history-section">
              <h3>Recent Passwords</h3>
              <div className="history-list" id="password-history">
                {history.length === 0 ? (
                  <p style={{ opacity: 0.6 }}>No recent passwords yet</p>
                ) : (
                  history.map((pwd, index) => (
                    <div className="history-item" key={index}>
                      <span className="history-password">{pwd}</span>
                      <div className="history-actions">
                        <button
                          className="copy-history-btn"
                          onClick={() => copyToClipboard(pwd)}
                        >
                          📋
                        </button>
                        <button
                          className="remove-history-btn"
                          onClick={() => removeHistoryItem(index)}
                        >
                          🗑️
                        </button>
                      </div>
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

export default PasswordGenerator;
