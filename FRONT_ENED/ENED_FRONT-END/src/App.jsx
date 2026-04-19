import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/Home"
import TestText2 from "./components/testText2"
import VideoUpload from "./components/VideoUpload"

import Login from "./pages/login"
import CreateUser from "./pages/CreateUser"
import AdminProfile from "./components/adminProfile"
import Profile from "./components/profile"
import CreateCourse from "./components/adminCreateCourse"

import ProtectUnloggedPages from "./utils/ProtectUnloggedPages"
import ProtectRoute from "./components/protectRoute";

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/posttext" element={<TestText2/>}></Route>
        <Route path="/postvideo" element={<VideoUpload/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/createUser" element={<CreateUser/>}></Route>

        <Route element={<ProtectRoute/>}>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/profile" element={<Profile/>}></Route>
          <Route path="/admin/profile" element={<AdminProfile/>}></Route>
          <Route path="/admin/createCourse" element={<CreateCourse/>}></Route>
        </Route>

      </Routes>
    </Router>
    </>
  )
}

export default App
