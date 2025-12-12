import React, { useEffect, useState } from "react";
import axios from "axios";
import "./News.css";

const News = ({ onLogout }) => {
  const [articles, setArticles] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/news/general")
      .then((res) => {
        setArticles(res.data);
      })
      .catch((error) => {
        console.error("Error fetching news:", error);
      });
  }, []);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <section className="bg-light p-3 p-md-4 p-xl-5">
      <div className="container">
        <h2 className="text-center mb-4"> News</h2>
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search articles..."
          style={{
            width: "100%",
            maxWidth: "500px",
            display: "block",
            margin: "0 auto 20px auto",
            padding: "8px 12px",
            fontSize: "16px",
            borderRadius: "20px",
            border: "1px solid #ccc",
            backgroundColor: "white",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
          }}
          aria-label="Search articles"
        />
        <div className="row">
          {articles
            .filter((article) =>
              article.title.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((article, index) => (
              <div className="col-md-6 col-lg-4 mb-4" key={index}>
                <div className="card h-100 shadow-sm">
                  {article.image && (
                    <img
                      src={article.image}
                      className="card-img-top"
                      alt={article.title}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title">{article.title}</h5>
                    <p className="card-text">{article.summary}</p>
                    {article.url && (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        Read More
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
      {/* <button
        onClick={() => {
          if (typeof onLogout === "function") {
            onLogout();
          }
        }}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: "grey",
          color: "white",
          border: "none",
          padding: "10px 15px",
          cursor: "pointer",
          borderRadius: "5px",
          zIndex: 1000,
        }}
      >
        Logout
      </button> */}
    </section>
  );
};

export default News;


















