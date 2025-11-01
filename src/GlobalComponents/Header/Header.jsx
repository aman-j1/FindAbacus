import React, {useState} from 'react'
import Logo from '../../Images/Abacus.png';
import {Link} from 'react-router'
import './Header.css';

const Header = () => {
  const [active, setActive] = useState(false);

  function handleToggle() {
    setActive(!active)
  } 
  return (
    <header>
        <nav className="navbar glass">
            <div className="nav-container">
                <div className="nav-logo">
                    <Link to="/">
                        <img src={Logo} alt="FindAbacus Logo" className="logo-image" />
                    </Link>
                </div>
                <button className="mobile-menu-toggle" onClick={handleToggle}>☰</button>
                <ul className={active ? "nav-menu active": "nav-menu"} id="nav-menu">
                    <li><Link to="#home">Home</Link></li>
                    <li><Link to="#tools">Tools</Link></li>
                    <li><Link to="#about">About</Link></li>
                </ul>
            </div>
        </nav>
    </header>
  )
}

export default Header