import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link, useLocation } from "react-router-dom";

const Signin = ({ onSignIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/signin", {
        email,
        password,
      });

      if (res.data.message === "Signin successful") {
        if (onSignIn) {
          onSignIn();
        }

        // ✅ Redirect to the page the user originally wanted (default: /latest-news)
        const redirectPath = location.state?.from || "/latest-news";
        navigate(redirectPath);
      } else {
        alert(res.data.error || "Invalid credentials. Please try again.");
      }
    } catch (error) {
      console.error("Signin error:", error.response?.data || error.message);
      alert(
        error.response?.data?.error ||
          "Signin failed. Please check your server or credentials."
      );
    }
  };

  return (
    <section className="bg-light p-3 p-md-4 p-xl-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-9 col-lg-7 col-xl-6 col-xxl-5">
            <div className="card border border-light-subtle rounded-4">
              <div className="card-body p-3 p-md-4 p-xl-5">
                <div className="text-center mb-4">
                  <img
                    src="https://st2.depositphotos.com/6789684/12262/v/450/depositphotos_122620866-stock-illustration-illustration-of-flat-icon.jpg"
                    alt="Logo"
                    width="100"
                    height="100"
                  />
                </div>

                <h2 className="h4 text-center">Signin</h2>
                <h3 className="fs-6 fw-normal text-secondary text-center mb-4">
                  Enter your details to login
                </h3>

                <form onSubmit={handleSubmit}>
                  <div className="row gy-3">
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          placeholder="name@example.com"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <label htmlFor="email">Email</label>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="password"
                          className="form-control"
                          id="password"
                          placeholder="Password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <label htmlFor="password">Password</label>
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="d-grid">
                        <button className="btn btn-primary" type="submit">
                          Sign in
                        </button>
                      </div>
                    </div>
                  </div>
                </form>

                <div className="text-center mt-3">
                  <p>
                    Don&apos;t have an account yet?{" "}
                    <Link to="/signup" className="link-primary">
                      Sign Up
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Signin;