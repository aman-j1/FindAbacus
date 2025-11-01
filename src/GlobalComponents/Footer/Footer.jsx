import React from 'react'
import { Link } from 'react-router'
import './Footer.css'


const Footer = () => {
  return (
    <footer>
        <div className="container">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>FindAbacus</h3>
                    <p>Free online tools for everyone. No registration required.</p>
                </div>
                <div className="footer-section">
                    <h4>Time Tools</h4>
                    <ul>
                        <li><Link to="/stopwatch">Stopwatch</Link></li>
                        <li><Link to="/timer">Timer</Link></li>
                    </ul>
                </div>                
                <div className="footer-section">
                    <h4>Calculators</h4>
                    <ul>
                        <li><Link to="/calculator">Scientific Calculator</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Security Tools</h4>
                    <ul>
                        <li><Link to="/password-generator">Password Generator</Link></li>                       
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Utilities</h4>
                    <ul>
                        <li><Link to="/qr-code-generator">QR Code Generator</Link></li>
                        <li><Link to="/color-picker">Color Picker</Link></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2024 FindAbacus. All rights reserved.</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer