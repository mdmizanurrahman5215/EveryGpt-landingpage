import { useState } from "react";

import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import ChatBot from "./pages/ChatBot";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import Footer from "./components/Footer";
import Signin from "./components/auth/Signin";
import SignUp from "./components/auth/SignUp";
import ResetPassword from "./components/auth/ResetPassword";
import VerifyCode from "./components/auth/VerifyCode";
import NewPassword from "./components/auth/NewPassword";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/chat-bot" element={<ChatBot/>}/>
          <Route path="/pricing" element={<Pricing/>}/>
          <Route path="/blog" element={<Blog/>}/>
          <Route path="/signin" element={<Signin/>}/>
          <Route path="/signup" element={<SignUp/>}/>
          <Route path="/reset-password" element={<ResetPassword/>}/>
          <Route path="/verify-code" element={<VerifyCode/>}/>
          <Route path="/new-password" element={<NewPassword/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App;
