import { useState, useEffect } from 'react';
import BuildGrid from '../components/BuildGrid';

function Favorites() {
  const [favoriteBuilds, setFavoriteBuilds] = useState([]);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favoriteBuild')) || [];
    setFavoriteBuilds(favorites);
  }, []);

  return (
    <main className="main-content">
      <div className="content-header">
        <h2>My Favorites</h2>
        <p>Your saved builds collection</p>
      </div>
      {favoriteBuilds.length > 0 ? (
        <BuildGrid builds={favoriteBuilds} />
      ) : (
        <div className="empty-state">
          <p>No favorite builds yet. Start adding some from the builds page!</p>
        </div>
      )}
    </main>
  );
};

export default Favorites;