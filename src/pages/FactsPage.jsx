import React, { useEffect, useState } from 'react';
import './FactsPage.css';

// 🗂 Fallback data with colorful icons
const placeholderFacts = [
  {
    title: "Grand Canyon",
    icon: "🟤",
    extract: "The Grand Canyon is a steep-sided canyon carved by the Colorado River in Arizona, United States.",
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Grand_Canyon" } }
  },
  {
    title: "Aurora Borealis",
    icon: "🌌",
    extract: "Aurora Borealis, or the Northern Lights, is a natural light display seen in polar regions.",
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Aurora" } }
  },
  {
    title: "Petra",
    icon: "🏛️",
    extract: "Petra is an archaeological city in Jordan, famous for rock-cut architecture and water systems.",
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Petra" } }
  },
  {
    title: "Great Barrier Reef",
    icon: "🐠",
    extract: "The Great Barrier Reef is the world’s largest coral reef system, located in Australia.",
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Great_Barrier_Reef" } }
  },
  {
    title: "Taj Mahal",
    icon: "🕌",
    extract: "The Taj Mahal is a white marble mausoleum in India and a UNESCO World Heritage Site.",
    content_urls: { desktop: { page: "https://en.wikipedia.org/wiki/Taj_Mahal" } }
  }
];

const FactsPage = ({initialQuery = ''}) => {
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [facts, setFacts] = useState(placeholderFacts);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFacts = async () => {
      if (!searchTerm) {
        setFacts(placeholderFacts);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const searchRes = await fetch(
          `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
            searchTerm
          )}&format=json&origin=*`
        );
        const searchData = await searchRes.json();
        const topResults = searchData.query.search.slice(0, 5);

        const details = await Promise.all(
          topResults.map(async (result) => {
            const title = result.title;
            const summaryRes = await fetch(
              `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
            );
            const data = await summaryRes.json();
            return { ...data, icon: "🌍" }; // Default globe icon for API results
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
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchTerm(searchInput.trim());
  };

  return (
    <div className="facts-page">
      <h2>Interesting Facts</h2>

      <form onSubmit={handleSearch} className="location-search-form">
        <input
          type="text"
          placeholder="Enter a place..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">🔍 Search</button>
      </form>

      {loading && <p>Loading facts...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className="facts-list">
        {facts.map((item, i) => (
          <div key={i} className="fact-card">
            <div className="fact-icon">{item.icon}</div>
            <div className="fact-content">
              <h3>{item.title}</h3>
              <p>{item.extract}</p>
              {item.content_urls?.desktop?.page && (
                <a href={item.content_urls.desktop.page} target="_blank" rel="noopener noreferrer">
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
