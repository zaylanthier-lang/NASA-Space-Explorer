import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ImageList from "../components/ImageList";

const Explore = () => {
  const [images, setImages] = useState(() => {
    const savedImages = sessionStorage.getItem("nasaImages");
    return savedImages ? JSON.parse(savedImages) : [];
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState(() => {
    return sessionStorage.getItem("nasaSearchTerm") || "";
  });

  const fetchImages = async (query) => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://images-api.nasa.gov/search?q=${query}&media_type=image`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch NASA data.");
      }

      const data = await response.json();

      setImages(data.collection.items);
      setSearchTerm(query);

      sessionStorage.setItem("nasaImages", JSON.stringify(data.collection.items));
      sessionStorage.setItem("nasaSearchTerm", query);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="explore">
      <h1>Explore NASA Images</h1>

      <SearchBar onSearch={fetchImages} />

      {loading && <p>Loading images...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && images.length > 0 && (
        <>
          <h2>Results for "{searchTerm}"</h2>
          <ImageList images={images} />
        </>
      )}
    </div>
  );
};

export default Explore;