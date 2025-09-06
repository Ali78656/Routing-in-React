import React from "react";
import { useSearchParams } from "react-router-dom";

function Filter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const age = searchParams.get("age");
  const role = searchParams.get("role");

  return (
    <div>
      <h3>Age is : {age}</h3>
      <h3>Role is: {role}</h3>
      <button onClick={() => setSearchParams({ age: "25", role :"Full stack"})}>Set Age</button>
       {/* <button onClick={() => setSearchParams({ role: "React" })}>Set Role</button> */}
    </div>
  );
}

export default Filter;
