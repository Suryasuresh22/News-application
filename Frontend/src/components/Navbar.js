import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = ({ isAuthenticated, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showModal, setShowModal] = useState(false);

  // ✅ Corrected: navigate to /latest-news when authenticated
  const handleNewsClick = (event) => {
    event.preventDefault();
    if (isAuthenticated) {
      navigate("/latest-news");
    } else {
      setShowModal(true);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    navigate("/signin");
  };

  const handleBackClick = () => {
    navigate("/"); // Navigate back to home page
  };

  // Render full navbar on the Home page regardless of authentication status
  if (location.pathname === "/") {
    return (
      <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
          <div className="container-fluid">
            <a className="navbar-brand" href="/">
              GlobalPoint News
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse justify-content-end"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav mb-2 mb-lg-0 d-flex align-items-center gap-3">
                <li className="nav-item">
                  <a
                    className="nav-link active"
                    aria-current="page"
                    href="/"
                  >
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/news" className="nav-link">
                    News
                  </a>
                </li>
                {/* ✅ Corrected Latest News link */}
                <li className="nav-item">
                  <a
                    className="nav-link"
                    href="/latest-news"
                    onClick={handleNewsClick}
                  >
                    Latest News
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/signin">
                    Signin
                  </a>
                </li>
                {isAuthenticated && (
                  <li className="nav-item">
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => {
                        onLogout();
                        navigate("/");
                      }}
                    >
                      Logout
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </nav>

        {showModal && (
          <div
            className="modal"
            style={{
              display: "block",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              position: "fixed",
              zIndex: 1050,
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              overflow: "auto",
            }}
          >
            <div
              className="modal-dialog modal-dialog-centered"
              role="document"
              style={{
                maxWidth: "400px",
                margin: "1.75rem auto",
                padding: "1rem",
                backgroundColor: "white",
                borderRadius: "0.3rem",
                boxShadow: "0 3px 9px rgba(0, 0, 0, 0.5)",
              }}
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Notice</h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={handleModalClose}
                    style={{
                      border: "none",
                      backgroundColor: "transparent",
                      fontSize: "1.5rem",
                      cursor: "pointer",
                    }}
                  >
                    &times;
                  </button>
                </div>
                <div className="modal-body">
                  <p>Please sign in.</p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleModalClose}
                  >
                    OK
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // Existing navbar for authenticated users
  if (isAuthenticated) {
    return (
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid d-flex align-items-center">
          <button
            className="btn btn-link p-0 me-3"
            onClick={handleBackClick}
            aria-label="Back"
            style={{
              fontSize: "1.5rem",
              textDecoration: "none",
              color: "inherit",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            &#8592;
          </button>
          <a className="navbar-brand" href="/">
            GlobalPoint News
          </a>
        </div>
      </nav>
    );
  }

  // Default navbar for not authenticated users (other than home page)
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            GlobalPoint News
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="collapse navbar-collapse"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a
                  className="nav-link active"
                  aria-current="page"
                  href="/"
                >
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="/news"
                  className="nav-link"
                  onClick={handleNewsClick}
                >
                  News
                </a>
              </li>
              {/* ✅ Corrected Latest News link */}
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="/latest-news"
                  onClick={handleNewsClick}
                >
                  Latest News
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/signin">
                  Signin
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {showModal && (
        <div
          className="modal"
          style={{
            display: "block",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            position: "fixed",
            zIndex: 1050,
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            overflow: "auto",
          }}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            role="document"
            style={{
              maxWidth: "400px",
              margin: "1.75rem auto",
              padding: "1rem",
              backgroundColor: "white",
              borderRadius: "0.3rem",
              boxShadow: "0 3px 9px rgba(0, 0, 0, 0.5)",
            }}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Notice</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={handleModalClose}
                  style={{
                    border: "none",
                    backgroundColor: "transparent",
                    fontSize: "1.5rem",
                    cursor: "pointer",
                  }}
                >
                  &times;
                </button>
              </div>
              <div className="modal-body">
                <p>Please sign in.</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleModalClose}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;