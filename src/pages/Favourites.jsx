import { useMovieContext } from "../contexts/FavouriteContext";
import "../css/Favourites.css";

function Favourites() {
  const { favourites } = useMovieContext();

  if (favourites) {
    return (
      <div className="movies-grid">
      {favourites.map((movie) => (
        <MovieCard movie={movie} key={movie.id} />
      ))}
      </div>
    );
  }

  return (
    <div className='favourites'>
      <h2>Your Favourites</h2>
      <div className="favourites-empty">
         <h2>No Favourites Movies Yet</h2>
         <p>Start adding movies to your favourites and they will appear here.</p>
         {/* Render the list of favourite movies here */}
      </div>
    </div>
  );
}

export default Favourites;
