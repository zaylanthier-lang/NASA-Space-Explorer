import { useLocation, useNavigate } from "react-router-dom";

const PhotoDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const image = location.state?.image;

  if (!image) {
    return (
      <div className="photo-details">
        <h1>Photo Not Found</h1>
        <p>Please go back and select a photo from the Explore page.</p>
        <button onClick={() => navigate("/explore")}>Back to Explore</button>
      </div>
    );
  }

  const imageData = image.data[0];
  const imageUrl = image.links?.[0]?.href;

  return (
    <div className="photo-details">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Go Back
      </button>

      <img className="details-image" src={imageUrl} alt={imageData.title} />

      <div className="details-content">
        <h1>{imageData.title}</h1>

        <p>
          <strong>Date:</strong> {imageData.date_created?.slice(0, 10)}
        </p>

        <p>
          <strong>NASA ID:</strong> {imageData.nasa_id}
        </p>

        <p>
          <strong>Description:</strong>
        </p>

        <p>{imageData.description || "No description available."}</p>
      </div>
    </div>
  );
};

export default PhotoDetails;