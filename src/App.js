import "./App.css";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Profile from "./pages/Profile";
import SignIn from "./pages/SignIn";
import Signup from "./pages/Signup";
import Page from "./pages/404";
import User from "./components/User";
import Filter from "./components/Filter";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Home" element={<Home />} />
      <Route path="/Contact" element={<Contact />} />
      <Route path="/About-me" element={<About />} />
      <Route path="/Profile/:id" element={<Profile />} />
      <Route path="/Sign-In" element={<SignIn />} />
      <Route path="/Sign-up" element={<Signup />} />
      <Route path="/user/:name" element={<User />} />
      <Route path="/filter" element={<Filter/>} />
      <Route path="*" element={<Page />} />
    </Routes>
  );
}

export default App;
