import { useState } from "react";

const suggestions = [
  "Mars",
  "Moon",
  "Galaxy",
  "Apollo",
  "Astronaut",
  "Earth",
  "Saturn",
  "Jupiter",
  "James Webb",
  "Nebula",
  "ISS",
  "Black Hole",
];

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const filteredSuggestions = suggestions.filter((word) =>
    word.toLowerCase().startsWith(query.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    onSearch(query);
    setQuery("");
  };

  const handleSuggestionClick = (word) => {
    setQuery("");
    onSearch(word);
  };

  return (
    <div className="search-container">
      <form className="search-bar" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search Mars, Moon, Galaxy..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {query && filteredSuggestions.length > 0 && (
        <div className="suggestions">
          {filteredSuggestions.map((word) => (
            <button
              key={word}
              type="button"
              className="suggestion-item"
              onClick={() => handleSuggestionClick(word)}
            >
              {word}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;