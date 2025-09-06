import React from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useNavigate } from "react-router";
const Home = () => {
  const navigate = useNavigate();
  const click = () => {
    navigate("/About-me");
  };
  const filter = () => {
    navigate("/filter?age=25&role=Full stack");
  };
  return (
    <div>
      <Nav />
      <h1>Home Page</h1>
      <button onClick={click}>Go to About Page</button>
      <br />
      <button onClick={filter}>Go to Filter page</button>
      <Footer />
    </div>
  );
};

export default Home;
