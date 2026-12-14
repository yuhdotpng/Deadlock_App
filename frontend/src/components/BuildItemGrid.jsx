

function BuildItemGrid({ items }) {
  return (
    <div className="movie-grid">
      {items.map(item => (
        <img src = {item}></img>
      ))}
    </div>
  );
};

export default BuildItemGrid;
