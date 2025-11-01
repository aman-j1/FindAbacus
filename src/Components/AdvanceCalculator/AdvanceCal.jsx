import React, { useState } from "react";
import {
  evaluate,
  round,
  sin,
  cos,
  tan,
  log10,
  log,
  sqrt,
  pow,
  abs,
  factorial,
  pi,
  e,
} from "mathjs";
import "./AdvanceCal.css";

const AdvancedCalculator = () => {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const [showResult, setShowResult] = useState(false);

  // Append value to display
  const appendToDisplay = (value) => {
    setDisplay((prev) => (prev === "0" ? value : prev + value));
  };

  // Clear the calculator display
  const clearCalc = () => setDisplay("0");

  // Clear everything including history
  const clearAll = () => {
    setDisplay("0");
    setHistory([]);
    setResult("");
  };

  // Remove last character
  const backspace = () => {
    setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
  };

  // Add a math function like sin( )
  const addMathFunction = (fn) => {
    const functions = {
      sin: "sin(",
      cos: "cos(",
      tan: "tan(",
      log: "log10(",
      ln: "log(",
      sqrt: "sqrt(",
      pow: "pow(",
      abs: "abs(",
      factorial: "factorial(",
    };
    appendToDisplay(functions[fn] || "");
  };

  // Evaluate display expression
  const calculate = () => {
    try {
      const val = evaluate(display);
      const rounded = round(val, 6);
      setDisplay(String(rounded));
      setResult(rounded);
      setHistory((prev) => [
        { expr: display, result: rounded },
        ...prev.slice(0, 9),
      ]);
    } catch (err) {
      setDisplay("Error");
    }
  };

  // Solve custom expression input
  const solveExpression = () => {
  try {
    const val = evaluate(expression);
    const rounded = round(val, 8);
    setResult(rounded);
    setShowResult(true);
    setHistory((prev) => [
      { expr: expression, result: rounded },
      ...prev.slice(0, 9),
    ]);
  } catch {
    setResult("Please enter an expression");
    setShowResult(true); // still show error
  }
};
  // Use last result in calculator
  const useLastResult = () => {
    if (result !== "") {
      setDisplay(String(result));
    }
  };

  return (
    <section className="tool-section">
      <div className="container">
        <div className="tool-container glass">
          <div className="tool-header">
            <h2>Advanced Calculator</h2>
            <p>
              Scientific calculator with advanced math functions and expression
              parsing
            </p>
          </div>

          {/* Expression Input */}
          <div className="expression-input-container">
            <label htmlFor="expression-input">
              Enter Mathematical Expression:
            </label>
            <div className="expression-input-wrapper">
              <input
                type="text"
                id="expression-input"
                placeholder="e.g., sin(45 deg) + cos(30 deg) * sqrt(16)"
                value={expression}
                onChange={(e) => setExpression(e.target.value)}
              />
              <button
                id="solve-expression"
                className="solve-btn"
                onClick={solveExpression}
              >
                Solve
              </button>
            </div>
            {result && 
            <div className="expression-result" id="expression-result">
              <p>Result: {result}</p>
            </div>
            }
          </div>

          {/* Calculator */}
          <div className="calculator-container">
            <div className="calculator-main">
              <div className="calculator">
                <div className="calculator-display" id="calc-display">
                  {display}
                </div>

                <div className="calculator-buttons">
                  {/* Scientific Functions Row */}
                  <button
                    className="calc-btn function-btn"
                    onClick={() => addMathFunction("sin")}
                  >
                    sin
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => addMathFunction("cos")}
                  >
                    cos
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => addMathFunction("tan")}
                  >
                    tan
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => addMathFunction("log")}
                  >
                    log
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => addMathFunction("ln")}
                  >
                    ln
                  </button>

                  {/* Math Functions Row */}
                  <button
                    className="calc-btn function-btn"
                    onClick={() => addMathFunction("sqrt")}
                  >
                    √
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => addMathFunction("pow")}
                  >
                    x^y
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => addMathFunction("abs")}
                  >
                    |x|
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => addMathFunction("factorial")}
                  >
                    n!
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => appendToDisplay("(")}
                  >
                    (
                  </button>

                  {/* Constants and Parentheses Row */}
                  <button
                    className="calc-btn function-btn"
                    onClick={() => appendToDisplay(")")}
                  >
                    )
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => appendToDisplay("pi")}
                  >
                    π
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => appendToDisplay("e")}
                  >
                    e
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => appendToDisplay("*pi/180")}
                  >
                    deg→rad
                  </button>
                  <button
                    className="calc-btn function-btn"
                    onClick={() => appendToDisplay("*180/pi")}
                  >
                    rad→deg
                  </button>

                  {/* Numbers and Operations Row 1 */}
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay("7")}
                  >
                    7
                  </button>
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay("8")}
                  >
                    8
                  </button>
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay("9")}
                  >
                    9
                  </button>
                  <button
                    className="calc-btn operator-btn"
                    onClick={() => appendToDisplay("/")}
                  >
                    /
                  </button>
                  <button className="calc-btn clear-btn" onClick={clearCalc}>
                    C
                  </button>

                  {/* Numbers and Operations Row 2 */}
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay("4")}
                  >
                    4
                  </button>
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay("5")}
                  >
                    5
                  </button>
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay("6")}
                  >
                    6
                  </button>
                  <button
                    className="calc-btn operator-btn"
                    onClick={() => appendToDisplay("*")}
                  >
                    ×
                  </button>
                  <button className="calc-btn function-btn" onClick={backspace}>
                    ⌫
                  </button>

                  {/* Numbers and Operations Row 3 */}
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay("1")}
                  >
                    1
                  </button>
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay("2")}
                  >
                    2
                  </button>
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay("3")}
                  >
                    3
                  </button>
                  <button
                    className="calc-btn operator-btn"
                    onClick={() => appendToDisplay("-")}
                  >
                    -
                  </button>
                  <button className="calc-btn clear-btn" onClick={clearAll}>
                    AC
                  </button>

                  {/* Bottom Row */}
                  <button
                    className="calc-btn number-btn"
                    style={{ gridColumn: "span 2" }}
                    onClick={() => appendToDisplay("0")}
                  >
                    0
                  </button>
                  <button
                    className="calc-btn number-btn"
                    onClick={() => appendToDisplay(".")}
                  >
                    .
                  </button>
                  <button
                    className="calc-btn operator-btn"
                    onClick={() => appendToDisplay("+")}
                  >
                    +
                  </button>
                  <button className="calc-btn equals-btn" onClick={calculate}>
                    =
                  </button>
                </div>
              </div>

              {/* History Sidebar */}
              <div className="calculator-history">
                <h3>📊 Calculation History</h3>
                <div className="history-controls">
                  <button className="clear-history-btn" onClick={clearAll}>
                    Clear All
                  </button>
                  {result && (
                    <button className="use-result-btn" onClick={useLastResult}>
                      Use Last Result
                    </button>
                  )}
                </div>
                <div className="history-list">
                  {history.length === 0 ? (
                    <p>No calculations yet</p>
                  ) : (
                    history.map((item, index) => (
                      <p key={index}>
                        <strong>{item.expr}</strong> = {item.result}
                      </p>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Function Help */}
            <div className="math-help">
              <h3>Available Functions</h3>
              <div class="function-grid">
                <div class="function-item">
                  <strong>sin(x)</strong> - Sine function
                </div>
                <div class="function-item">
                  <strong>cos(x)</strong> - Cosine function
                </div>
                <div className="function-item">
                  <strong>tan(x)</strong> - Tangent function
                </div>
                <div className="function-item">
                  <strong>log(x)</strong> - Base 10 logarithm
                </div>
                <div className="function-item">
                  <strong>ln(x)</strong> - Natural logarithm
                </div>
                <div className="function-item">
                  <strong>sqrt(x)</strong> - Square root
                </div>
                <div className="function-item">
                  <strong>pow(x,y)</strong> - x to the power of y
                </div>
                <div className="function-item">
                  <strong>abs(x)</strong> - Absolute value
                </div>
                <div className="function-item">
                  <strong>fact(x)</strong> - Factorial
                </div>
                <div className="function-item">
                  <strong>pi</strong> - π (3.14159...)
                </div>
                <div className="function-item">
                  <strong>e</strong> - Euler's number (2.71828...)
                </div>
                <div className="function-item">
                  <strong>deg(x)</strong> - Convert radians to degrees
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvancedCalculator;
