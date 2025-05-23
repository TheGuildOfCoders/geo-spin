import React, { useEffect, useState } from 'react';
import './FactsPage.css';

// 🗂 Fallback data shown before any search is performed or if API call fails
const placeholderFacts = [
  {
    title: "Mount Everest",
    extract: "Mount Everest is the Earth's highest mountain above sea level, located in the Himalayas.",
    thumbnail: { source: "https://upload.wikimedia.org/wikipedia/commons/6/60/Mount_Everest_as_seen_from_Drukair2_PLW_edit.jpg" },
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Mount_Everest" } },
  },
  {
    title: "Great Wall of China",
    extract: "The Great Wall of China is a series of fortifications that stretches thousands of miles across northern China.",
    thumbnail: { source: "https://upload.wikimedia.org/wikipedia/commons/1/10/20090529_Great_Wall_8185.jpg" },
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Great_Wall_of_China" } },
  },
  {
    title: "Eiffel Tower",
    extract: "The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France.",
    thumbnail: { source: "https://upload.wikimedia.org/wikipedia/commons/a/af/Tour_Eiffel_Wikimedia_Commons.jpg" },
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Eiffel_Tower" } },
  },
  {
    title: "Amazon Rainforest",
    extract: "The Amazon rainforest is the largest tropical rainforest in the world, known for its biodiversity.",
    thumbnail: { source: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Amazon_rainforest.jpg" },
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Amazon_rainforest" } },
  },
  {
    title: "Sahara Desert",
    extract: "The Sahara is the largest hot desert in the world, covering much of North Africa.",
    thumbnail: { source: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Sahara_satellite_hires.jpg" },
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Sahara" } },
  },
];

const FactsPage = () => {
  // 🎯 Controlled input for search field
  const [searchInput, setSearchInput] = useState('');

  // 🧠 Term to trigger the Wikipedia API call
  const [searchTerm, setSearchTerm] = useState('');

  // 📄 Fetched facts to display (starts with placeholder data)
  const [facts, setFacts] = useState(placeholderFacts);

  // 🔁 State for loading and error UI feedback
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFacts = async () => {
      // ⏳ Reset to default if search is empty
      if (!searchTerm) {
        setFacts(placeholderFacts);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // 1️⃣ Search for relevant Wikipedia articles
        const searchRes = await fetch(
          `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
            searchTerm
          )}&format=json&origin=*`
        );
        const searchData = await searchRes.json();
        const topResults = searchData.query.search.slice(0, 5); // Grab top 5 articles

        // 2️⃣ Fetch summaries and details for each article
        const details = await Promise.all(
          topResults.map(async (result) => {
            const title = result.title;
            const summaryRes = await fetch(
              `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
            );
            return await summaryRes.json();
          })
        );

        setFacts(details);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch facts.");
      } finally {
        setLoading(false);
      }
    };

    fetchFacts();
  }, [searchTerm]); // 🔁 Re-run when searchTerm changes

  // 🔍 Submit handler to trigger new search
  const handleSearch = (e) => {
    e.preventDefault();
    setSearchTerm(searchInput.trim());
  };

  return (
    <div className="facts-page">
      <h2>Interesting Facts</h2>

      {/* 🧭 Search bar UI */}
      <form onSubmit={handleSearch} className="location-search-form">
        <input
          type="text"
          placeholder="Enter a place..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      {/* ⏳/⚠️ Loading and error messages */}
      {loading && <p>Loading facts...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* 📋 List of fact cards */}
      <div className="facts-list">
        {facts.map((item, i) => (
          <div key={i} className="fact-card">
            {/* 🖼 Optional image */}
            {item.thumbnail?.source && (
              <img src={item.thumbnail.source} alt={item.title} />
            )}
            <div className="fact-content">
              <h3>{item.title}</h3>
              <p>{item.extract}</p>
              {/* 🌐 External link to full article */}
              {item.content_urls?.desktop?.page && (
                <a
                  href={item.content_urls.desktop.page}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read more on Wikipedia
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FactsPage;
