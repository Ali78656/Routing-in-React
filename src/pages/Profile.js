import React from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useParams } from "react-router";

const Profile = () => {
  const { id } = useParams(); // Destructure the id from useParams

  return (
    <div>
      <Nav />
      <h1>{`Profile ${id}`}</h1> {/* Use proper JSX string interpolation */}
      <Footer />
    </div>
  );
};

export default Profile;
