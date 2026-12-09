import {Link} from 'react-router-dom';
import {useFavorites} from '../favorites/context';
import {destinationKey} from '../favorites/storage';
export default function FavoritesPage(){
  const {favorites,toggle,storageError}=useFavorites();
  return <section className="search-hub"><p className="eyebrow">YOUR TRAVEL COLLECTION</p><h1>Saved destinations</h1><p>Keep the places you want to explore again. Saved on this browser, no account required.</p>{storageError&&<p role="status">Browser storage is unavailable; changes last only for this session.</p>}{favorites.length===0?<div className="current-card"><h2>Your next adventure awaits</h2><p>Search for a place and select Save destination to start your collection.</p><Link to="/">Explore the globe →</Link></div>:<div className="favorites-grid">{favorites.map(name=><article className="favorite-card" key={destinationKey(name)}><span className="eyebrow">SAVED PLACE</span><h2>{name}</h2><Link to={'/search/'+encodeURIComponent(name)+'/weather'}>Explore destination →</Link><button type="button" onClick={()=>toggle(name)} aria-label={'Remove '+name+' from saved destinations'}>Remove</button></article>)}</div>}</section>;
}
