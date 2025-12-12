import React from "react";

const Home = () => {
  // Get current date
  const today = new Date();

  // Format  (e.g., 26 November 2025)
  const formattedDate = today.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="container my-5">
      {}
      <section className="bg-light text-dark p-5 rounded-3 mb-5 shadow-lg">
        <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
          <h1 className="fw-bold display-4 mb-0 text-center">
            Welcome to <span className="text-warning">GlobalPoint</span>
          </h1>
          <img
            src="https://st2.depositphotos.com/6789684/12262/v/450/depositphotos_122620866-stock-illustration-illustration-of-flat-icon.jpg"
            alt="GlobalPoint Logo"
            width="70"
            height="70"
            className="rounded-circle border border-warning"
          />
        </div>
        <p className="lead mt-3 text-center">
          Your one-stop portal for the latest news across the globe.
        </p>

        {}
        <p className="text-center text-muted mt-2">
           Today’s Date: <strong>{formattedDate}</strong>
        </p>
      </section>

      {}
      <section className="mb-5">
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-4">
            <h2 className="card-title fw-bold text-secondary mb-3">Summary</h2>
            <p className="card-text fs-5 text-muted">
              Your destination for fast, reliable, and unbiased news. Stay updated
              with the latest headlines, breaking stories, and important updates
              from around the world — all in one place.
            </p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="mb-5">
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-4">
            <h2 className="card-title fw-bold text-secondary mb-3">About Us</h2>
            <p className="card-text fs-6 text-muted mb-2">
              GlobalPoint is a modern online news platform focused on delivering
              accurate, timely, and unbiased information from around the world.
              Our mission is to make news simple, clear, and accessible to
              everyone.
            </p>
            <p className="card-text fs-6 text-muted mb-2">
              We gather trusted reports and present them in a clean and
              user-friendly format, helping readers stay informed without
              confusion or distraction. Whether it's breaking updates or important
              global events, GlobalPoint ensures you never miss what matters.
            </p>
            <p className="card-text fs-6 text-muted">
              At GlobalPoint, we believe news should be truthful, reliable, and
              easy to reach — and that’s exactly what we aim to provide.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section>
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-4">
            <h2 className="card-title fw-bold text-secondary mb-3">Contact Us</h2>
            <p className="card-text fs-6">
               <strong>Email:</strong> support@globalpoint.com
            </p>
            <address className="card-text fs-6 mb-0">
              <strong>Address:</strong> <br />
              The Sentry <br />
              1629 K Street, NW, Suite 300 <br />
              Washington, DC 20006
            </address>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;