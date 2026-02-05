import "./App.css";
import React from "react";
import Myimg from "./Abhinav.jpg";
function App() {
  // var x = 25,
  //   y = 30;
  const app = { name: "Abhinav", age: 22, city: "kanpur", desgi: "devloper" };
  return (
    <>
      <h1>Uesr Information </h1>
      <ul>
        {Object.entries(app).map(([key, value]) => (
          <li key={key}>
            <strong>{key}:</strong> {value}
          </li>
        ))}
      </ul>
      {/* let count = 1 */}
      {/* <form>
        <h2>Login</h2>
        <input type="text" placeholder="User Name" />
        <br />
        <input type="text" placeholder="password" />
        <br />
        <input type="submit" value="Login" />
      </form> */}
      {/* <h3>React js</h3>
      <img src={Myimg} alt="myimg" width="120" height="120" /> */}
      {/* <h1>{count}</h1>
      <h2>the result is: {count * count}</h2> */}
      {/* <h2>Evaluting Expression</h2>
      <h3>
        {x}
        {">"}
        {y} {":"}
        {x > y ? "true" : "false"}
      </h3> */}
    </>
  );
}

export default App;
