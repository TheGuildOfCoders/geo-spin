import React, { useEffect, useState } from 'react';
import './AttractionsPage.css';

const AttractionsPage = ({initialQuery = ''}) => {
  // 🔍 Input for the location entered by user
  const [searchInput, setSearchInput] = useState(initialQuery);

  // 🔁 Actual search query sent to Wikipedia (default is a general term)
  const [query, setQuery] = useState(initialQuery ? initialQuery + ' tourist attractions' : 'famous tourist attractions');

  // 🗺 Data returned from Wikipedia about attractions
  const [attractions, setAttractions] = useState([]);

  // ⏳ UI loading indicator and error handling
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 📡 Wikipedia API base URL (REST + Search used)
  const API_BASE = 'https://en.wikipedia.org/w/api.php';

  useEffect(() => {
    if (!query) return;

    // 🌍 Fetch attractions based on query
    const fetchAttractions = async () => {
      setLoading(true);
      setError(null);

      try {
        // 1️⃣ Search Wikipedia for the top results
        const searchResponse = await fetch(
          `${API_BASE}?action=query&list=search&srsearch=${encodeURIComponent(
            query
          )}&format=json&origin=*`
        );
        const searchData = await searchResponse.json();
        const topResults = searchData.query.search.slice(0, 3); // Top 3 results

        // 2️⃣ For each result, fetch a summary with image
        const details = await Promise.all(
          topResults.map(async (result) => {
            const title = result.title;
            const detailRes = await fetch(
              `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
            );
            return await detailRes.json();
          })
        );

        setAttractions(details);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch tourist attractions.");
        setAttractions([]); // Reset on error
      } finally {
        setLoading(false);
      }
    };

    fetchAttractions();
  }, [query]); // 🔁 Re-run when `query` changes

  // 🔍 Form submit handler - updates the search query
  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (trimmed) setQuery(`${trimmed} tourist attractions`);
  };

  // 🪄 Placeholder content for loading or no data states
  const placeholderCards = [
    { title: "Loading...", extract: "Please wait while we fetch attractions." },
    { title: "Loading...", extract: "Please wait while we fetch attractions." },
    { title: "Loading...", extract: "Please wait while we fetch attractions." },
  ];

  // 🧠 Decide which cards to show: loading placeholders or real content
  const cardsToRender = loading ? placeholderCards : attractions;

  return (
    <div className="attractions-page">
      <h2>Tourist Attractions</h2>

      {/* 🔎 Search form for user to input a place */}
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


      {/* ⚠️ Display error if data fetch fails */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && !attractions.length && <p>No attractions found. Try another destination.</p>}
      <div className="attractions-list">
        {cardsToRender.map((item, index) => (
          <div key={item.pageid || item.title + index} className="attraction-card">
            {/* 🖼 Image if available, else placeholder */}
            {item.thumbnail?.source ? (
              <img src={item.thumbnail.source} alt={item.title} />
            ) : (
              <div style={{ height: '100px', backgroundColor: '#eee', marginBottom: '1rem' }} />
            )}
            <div className="attraction-content">
              <h3>{item.title}</h3>
              <p>{item.extract}</p>

              {/* 🌐 Link to full Wikipedia page */}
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

export default AttractionsPage;
