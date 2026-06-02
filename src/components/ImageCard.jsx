import { Link } from "react-router-dom";

const ImageCard = ({ image }) => {
  const imageData = image.data[0];
  const imageUrl = image.links?.[0]?.href;

  if (!imageUrl) return null;

  return (
    <Link
      to={`/photo/${imageData.nasa_id}`}
      state={{ image }}
      className="image-card"
    >
      <img src={imageUrl} alt={imageData.title} />

      <div className="image-card-content">
        <h3>{imageData.title}</h3>
        <p>{imageData.date_created?.slice(0, 10)}</p>
      </div>
    </Link>
  );
};

export default ImageCard;