import React from "react";
import { Routes, Route } from "react-router";
import Header from "./GlobalComponents/Header/Header";
import Footer from "./GlobalComponents/Footer/Footer";
import Home from "./Pages/Home/Home";
import QRCode from "./Pages/QRCode/QRCode";
import ScrollToTop from "./GlobalComponents/ScrollTop";
import AdvanceCal from "./Pages/AdvanceCalculator/AdvanceCal";
import { ColorPicker } from "./Pages/ColorPicker/ColorPicker";
import Timer from "./Pages/Timer/Timer";
import StopWatch from "./Pages/StopWatch/StopWatch";
import PasswordGen from "./Pages/PasswordGenerator/PasswordGen";


const App = () => {
  return (
    <>
      <Header />
      <ScrollToTop />
       <main>
      <Routes>       
          <Route path="/" element={<Home page="home"/>}/>
          <Route path="/qr-code-generator" element={<QRCode page="qr-generator"/>} />
          <Route path="/calculator" element={<AdvanceCal page="calculator"/>} />
          <Route path="/color-picker" element={<ColorPicker page="color-picker" />} />
          <Route path="/timer" element={<Timer page="timer" />}/>
          <Route path="/stopwatch" element={<StopWatch page="stopwatch"/>} />
          <Route path="/password-generator" element={<PasswordGen />}/>
      </Routes>
      </main>
      <Footer />
    </>
  );
};

export default App;
