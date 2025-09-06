import React, { useEffect } from "react";
import { useNavigate } from "react-router";

const Page = () => {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/Home");
    }, 3000); // Redirect after 3 seconds
  }, [navigate]);
  return (
    <div>
      <h1>404!</h1>
      <h2>Page Not Found</h2>
      <p>Redirecting to Home Page...</p>
    </div>
  );
};

export default Page;
