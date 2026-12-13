import { useParams, useNavigate } from "react-router";
import { movies } from "../data/movies";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <h2>הסרט לא נמצא</h2>;
  }

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>Year: {movie.year}</p>
      <p>Genre: {movie.genre}</p>
      <button onClick={() => navigate(-1)}>חזרה</button>
    </div>
  );
}