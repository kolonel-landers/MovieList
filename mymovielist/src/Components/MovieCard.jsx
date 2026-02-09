function MovieCard({ title, year, onDelete }) {
  return (
    <div style={{border: '1px solid gray', margin: '10px', padding: '10px'}}>
      <h2>{title}</h2>
      <p>Année : {year}</p>
      <button onClick={onDelete}>Supprimer</button>
    </div>
  );
}

export default MovieCard;
