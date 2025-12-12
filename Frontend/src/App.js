import "./App.css";
import News from "./components/News";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Signup from "./components/Signup";
import Signin from "./components/Signin";
import Footer from "./components/Footer";
import LatestNews from "./components/LatestNews";
import { BrowserRouter, Route, Routes, Navigate,useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

// ProtectedRoute component to restrict access based on auth
const ProtectedRoute = ({ isAuthenticated, children }) => {
  const location = useLocation();

  

  if (!isAuthenticated) {
    // ✅ Redirect to signin and remember the page user wanted
    return <Navigate to="/signin" state={{ from: location.pathname }} replace />;
  }

  return children;
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize from localStorage
  useEffect(() => {
    const savedAuth = localStorage.getItem("isAuthenticated");
    if (savedAuth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleSignIn = () => {
    setIsAuthenticated(true);
    localStorage.setItem("isAuthenticated", "true");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("isAuthenticated");
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <BrowserRouter>
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />

          <Route path="/signin" element={<Signin onSignIn={handleSignIn} />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/news" element={<News />} />

          {/* Single protected route for Latest News (remove duplicates) */}
          
          <Route
            path="/latest-news"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <LatestNews />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>

      <Footer />
    </div>
  );
}

export default App;