import ImageCard from "./ImageCard";

const ImageList = ({ images }) => {
  return (
    <div className="image-list">
      {images.map((image) => (
        <ImageCard
          key={image.data[0].nasa_id}
          image={image}
        />
      ))}
    </div>
  );
};

export default ImageList;