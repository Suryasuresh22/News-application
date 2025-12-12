const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config(); // load .env file

const app = express();
app.use(express.json());
app.use(cors());

// Import Mongoose models
const SignupModel = require("./models/Signup");
const NewsModel = require("./models/news");

// ------------------- DATABASE CONNECTION -------------------
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ DB connection error:", err.message));

// ------------------- AUTH ROUTES -------------------

// Signup Route
app.post("/api/signup", async (req, res) => {
  try {
    const { fname, lname, email, password } = req.body;

    if (!fname || !lname || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const existingUser = await SignupModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered" });
    }

    await SignupModel.create({ fname, lname, email, password });
    res.status(201).json({ message: "Signup successful" });
  } catch (error) {
    console.error("Signup error:", error.message);
    res.status(500).json({ error: "Server error during signup" });
  }
});

// Signin Route
app.post("/api/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const user = await SignupModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "No Record Found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ error: "Password incorrect" });
    }

    res.status(200).json({ message: "Signin successful" });
  } catch (error) {
    console.error("Signin error:", error.message);
    res.status(500).json({ error: "Server error during signin" });
  }
});

// ------------------- NEWS ROUTES -------------------

// Sample fallback news data
const sampleNews = [
  {
    title: "Breaking News: New Technology Released",
    summary:
      "A groundbreaking new technology has been released that will revolutionize the industry.",
    image: "https://via.placeholder.com/300x200?text=News+1",
    url: "https://example.com/news1",
  },
  {
    title: "Global Market Reaches New Heights",
    summary:
      "Financial markets around the world have reached unprecedented levels this quarter.",
    image: "https://via.placeholder.com/300x200?text=News+2",
    url: "https://example.com/news2",
  },
  {
    title: "Climate Initiative Gains Support",
    summary:
      "International climate initiatives are gaining widespread support from world leaders.",
    image: "https://via.placeholder.com/300x200?text=News+3",
    url: "https://example.com/news3",
  },
  {
    title: "Sports: Championship Finals Tonight",
    summary:
      "The championship finals are happening tonight. Here's what you need to know.",
    image: "https://via.placeholder.com/300x200?text=News+4",
    url: "https://example.com/news4",
  },
  {
    title: "Science Breakthrough in Medical Research",
    summary:
      "Researchers have made a major breakthrough in treating a common disease.",
    image: "https://via.placeholder.com/300x200?text=News+5",
    url: "https://example.com/news5",
  },
];

// General News Route (with optional category)
app.get("/api/news/:category?", async (req, res) => {
  const category = req.params.category || "general";
  try {
    // Try fetching news from MongoDB first
    const newsFromDB = await NewsModel.find(
      category === "general" ? {} : { category }
    );

    if (newsFromDB && newsFromDB.length > 0) {
      return res.json(newsFromDB);
    }

    // If DB is empty, fetch from external NewsAPI
    if (process.env.NEWS_API_KEY) {
      try {
        const response = await axios.get(
          `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${process.env.NEWS_API_KEY}`
        );
        if (response.data && response.data.articles) {
          const transformedArticles = response.data.articles.map((article) => ({
            title: article.title,
            summary: article.description || "",
            image: article.urlToImage || "",
            url: article.url,
          }));
          return res.json(transformedArticles);
        }
      } catch (apiError) {
        console.warn("NewsAPI fetch failed:", apiError.message);
      }
    }

    // Fallback to sample news
    console.log("Returning sample news data");
    res.json(sampleNews);
  } catch (error) {
    console.error("News fetch error:", error.message);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

// Latest News Route (returns latest 10 articles)
app.get("/api/latest-news", async (req, res) => {
  try {
    const newsFromDB = await NewsModel.find()
      .sort({ createdAt: -1 })
      .limit(10);

    if (newsFromDB && newsFromDB.length > 0) {
      return res.json(newsFromDB);
    }

    // Fallback to sample news if DB empty
    res.json(sampleNews);
  } catch (error) {
    console.error("Latest news fetch error:", error.message);
    res.status(500).json({ error: "Failed to fetch latest news" });
  }
});

// ------------------- DEFAULT ROUTE -------------------
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the News API" });
});

// ------------------- START SERVER -------------------
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});