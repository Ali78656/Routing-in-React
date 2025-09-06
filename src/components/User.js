import React from "react";
import Footer from "./Footer";
import Nav from "./Nav";
import { useParams } from "react-router";


const User = () => {
    const params = useParams();
    const { name } = params;
  return (
    <div>
      <Nav />
      <h1>This is {name} page</h1>
      <Footer />
    </div>
  );
};

export default User;
