
import React, { useEffect, useState } from 'react';
import './AttractionsPage.css';

const AttractionsPage = () => {
  const [searchInput, setSearchInput] = useState('');   // <-- add this line
  const [query, setQuery] = useState('famous tourist attractions'); // Default search on page load
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_BASE = 'https://en.wikipedia.org/w/api.php';

  useEffect(() => {
    if (!query) return;

    const fetchAttractions = async () => {
      setLoading(true);
      setError(null);

      try {
        const searchResponse = await fetch(
          `${API_BASE}?action=query&list=search&srsearch=${encodeURIComponent(
            query
          )}&format=json&origin=*`
        );
        const searchData = await searchResponse.json();
        const topResults = searchData.query.search.slice(0, 3);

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
        setAttractions([]); // Clear on error
      } finally {
        setLoading(false);
      }
    };

    fetchAttractions();
  }, [query]);

  const handleSearch = (e) => {
  e.preventDefault();
  const trimmed = searchInput.trim();
  if (trimmed) setQuery(`${trimmed} tourist attractions`);
};


  // Placeholder cards to show before fetch or when attractions is empty
  const placeholderCards = [
    { title: "Loading...", extract: "Please wait while we fetch attractions." },
    { title: "Loading...", extract: "Please wait while we fetch attractions." },
    { title: "Loading...", extract: "Please wait while we fetch attractions." },
  ];

  const cardsToRender = loading ? placeholderCards : (attractions.length > 0 ? attractions : placeholderCards);

  return (
    <div className="attractions-page">
      <h2>Tourist Attractions</h2>

      <form onSubmit={handleSearch} className="location-search-form">
  <input
    type="text"
    placeholder="Enter a place..."
    value={searchInput}
    onChange={(e) => setSearchInput(e.target.value)}
  />
  <button type="submit">🔍</button>
</form>


      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className="attractions-list">
        {cardsToRender.map((item, index) => (
          <div key={item.pageid || item.title + index} className="attraction-card">
            {item.thumbnail?.source ? (
              <img src={item.thumbnail.source} alt={item.title} />
            ) : (
              <div style={{height: '100px', backgroundColor: '#eee', marginBottom: '1rem'}} />
            )}
            <div className="attraction-content">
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

export default AttractionsPage;
