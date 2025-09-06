import React from "react";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div>
      <Nav />
      <h1>About-me</h1>
      <li>
        <Link to="/user/ali">Ali</Link>
      </li>
      <li>
        <Link to="/user/hassan">Hassan</Link>
      </li>
      <Footer />
    </div>
  );
};

export default About;
