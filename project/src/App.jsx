import "./App.css";
import React from "react";
import Myimg from "./Abhinav.jpg";

function App() {
  // var x = 25,
  //   y = 30;
  const app = [
    { name: "Abhinav", age: 22, city: "Kanpur", desgi: "Developer" },
    { name: "Rahul", age: 23, city: "Delhi", desgi: "Tester" },
    { name: "Amit", age: 24, city: "Mumbai", desgi: "Designer" },
  ];

  return (
    <>
      <div className="container">
        <div className="card">
          <h1 className="title">👤 User Information</h1>

          <ul className="list">
            {app.map((user, index) => (
              <li key={index} className="item">
                <strong>Name:</strong> {user.name},<strong> Age:</strong>{" "}
                {user.age},<strong> City:</strong> {user.city},
                <strong> Role:</strong> {user.desgi}
              </li>
            ))}
          </ul>

          {/* Optional Image */}
          {/* <img src={Myimg} alt="Abhinav" className="profile-img" /> */}
        </div>
      </div>
    </>
  );
}

export default App;
