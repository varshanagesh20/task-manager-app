import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg nav-bar bg-dark">
        <div className="container-fluid">
          {/* <a className="navbar-brand text-white" href="">
            {" "}
            Task Manager
          </a> */}
          <Link
            to={"/"}
            className="navbar-brand navbar"
            style={{ color: "white" }}
          >
            Task Manager
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon toggler"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" aria-current="page" to={"/"}>
                  Dashboard
                </Link>
              </li>

              <li className="nav-item">
                <Link to={"/users"} className="nav-link">
                  User
                </Link>
              </li>

              <li className="nav-item">
                <Link to={"/tasks"} className="nav-link">
                  Task
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
