import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

const LatestNews = () => {
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const speechSynthesisRef = useRef(window.speechSynthesis);
  const utteranceRef = useRef(null);

  useEffect(() => {
    // Try fetching directly from NewsAPI first
    axios
      .get(
        "https://newsapi.org/v2/top-headlines?country=us&apiKey="
      )
      .then((res) => {
        if (Array.isArray(res.data)) {
          // Unexpected shape: treat as array already
          setArticles(res.data.slice(0, 10));
        } else if (res.data && Array.isArray(res.data.articles)) {
          // Normal NewsAPI response
          setArticles(res.data.articles.slice(0, 10));
        } else {
          // Fallback to backend latest news
          axios
            .get("http://localhost:4000/api/latest-news")
            .then((res2) => {
              setArticles(
                Array.isArray(res2.data) ? res2.data.slice(0, 10) : []
              );
            })
            .catch(() => setArticles([]));
        }
      })
      .catch(() => {
        // If NewsAPI fails, fallback to backend latest news
        axios
          .get("http://localhost:4000/api/latest-news")
          .then((res2) => {
            setArticles(Array.isArray(res2.data) ? res2.data.slice(0, 10) : []);
          })
          .catch(() => setArticles([]));
      });
  }, []);

  const openModal = (article) => {
    setSelectedArticle(article);
  };

  const closeModal = () => {
    stopSpeech();
    setSelectedArticle(null);
  };

  const playSpeech = () => {
    if (!selectedArticle) return;
    stopSpeech();
    const text =
      selectedArticle.content ||
      selectedArticle.description ||
      "No additional content available.";
    if (text) {
      const utterance = new SpeechSynthesisUtterance(text);
      utteranceRef.current = utterance;
      speechSynthesisRef.current.speak(utterance);
    }
  };

  const stopSpeech = () => {
    if (speechSynthesisRef.current.speaking) {
      speechSynthesisRef.current.cancel();
      utteranceRef.current = null;
    }
  };

  return (
    <section className="bg-light p-3 p-md-4 p-xl-5">
      <div className="container">
        <h2 className="text-center mb-4">Latest News</h2>
        <div className="row">
          {articles.length === 0 && (
            <p className="text-center">
              No latest news articles are available at this time.
            </p>
          )}
          {articles.map((article, index) => (
            <div
              className="col-md-6 col-lg-4 mb-4"
              key={index}
              style={{ cursor: "pointer" }}
              onClick={() => openModal(article)}
            >
              <div className="card h-100 shadow-sm">
                {(article.image || article.urlToImage) && (
                  <img
                    src={article.image || article.urlToImage}
                    className="card-img-top"
                    alt={article.title}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{article.title}</h5>
                  <p className="card-text">
                    {article.summary ||
                      article.description ||
                      "No description available."}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedArticle && (
          <div
            className="modal show"
            tabIndex="-1"
            role="dialog"
            style={{
              display: "block",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
            onClick={closeModal}
          >
            <div
              className="modal-dialog modal-lg modal-dialog-centered"
              role="document"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">{selectedArticle.title}</h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={closeModal}
                  ></button>
                </div>
                <div className="modal-body">
                  {(selectedArticle.image || selectedArticle.urlToImage) && (
                    <img
                      src={selectedArticle.image || selectedArticle.urlToImage}
                      alt={selectedArticle.title}
                      className="img-fluid mb-3"
                    />
                  )}
                  <p>
                    {selectedArticle.content ||
                      selectedArticle.description ||
                      "No additional content available."}
                  </p>
                  {selectedArticle.url && (
                    <a
                      href={selectedArticle.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Read Full Article
                    </a>
                  )}
                  <div className="mt-3">
                    <button
                      type="button"
                      className="btn btn-success me-2"
                      onClick={playSpeech}
                      aria-label="Play Audio"
                    >
                      &#9658; Play
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={stopSpeech}
                      aria-label="Stop Audio"
                    >
                      &#9632; Stop
                    </button>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={closeModal}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestNews;