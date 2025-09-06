import React from "react";
import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <div>
      <h1>React-router</h1>
      <ul>
        <li>
          <NavLink to="/Home">Home</NavLink>
        </li>
        <li>
          <NavLink to="/Contact">Contact</NavLink>
        </li>
        <li>
          <NavLink to="/About-me">About me</NavLink>
        </li>
        <li>
          <NavLink to="/Sign-In">Sign-In</NavLink>
        </li>
        <li>
          <NavLink to="/Sign-up">Sign-up</NavLink>
        </li>
        <li>
          <NavLink to="/Profile">Profile</NavLink>
        </li>
        <li>
          <NavLink to="/Filter">Filter</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Nav;
