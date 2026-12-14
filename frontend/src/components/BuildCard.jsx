import { useState, useEffect } from 'react';
import BuildItemGrid from './BuildItemGrid';
import './BuildCard.css'
function BuildCard({ build }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favoriteBuild')) || [];
    const isBuildFavorite = favorites.some(fav => fav.name === build.name);
    setIsFavorite(isBuildFavorite);
  }, [build.id]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteBuild')) || [];
    
    if (isFavorite) {
      const updatedFavorites = favorites.filter(fav => fav.name !== build.name);
      localStorage.setItem('favoriteBuild', JSON.stringify(updatedFavorites));
      setIsFavorite(false);
    } else {
      favorites.push(build);
      localStorage.setItem('favoriteBuild', JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };


  return (
    <div className="build-card">
      <div className="build-header">
        <div className='top-left'>
        <h3 className="build-name">
            {build.name}
        </h3>
        <button className={`favorite-button ${isFavorite ? 'favorited' : ''}`}
          onClick={toggleFavorite}>
            {isFavorite ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
          </button>
        </div>
        <div className='charInfo'>
        <img src = {build.charImage}></img>
        <p className="charName">{build.charName}</p>
        </div>
        
      </div>
      <div className="build-items">
        <h3>Items</h3>
        <span>
            <BuildItemGrid items = {build.items}/>
        </span>
      </div>
      
    </div>
  );
};

export default BuildCard;