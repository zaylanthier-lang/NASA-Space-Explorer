import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to NASA Space Explorer</h1>

      <p>
        Discover amazing images from NASA's archives. Search for planets,
        galaxies, missions, astronauts, and more.
      </p>

      <p>
        Explore the universe through real photos and information provided by
        NASA's public API.
      </p>

      <Link to="/explore">
        <button>Start Exploring</button>
      </Link>
    </div>
  );
};

export default Home;