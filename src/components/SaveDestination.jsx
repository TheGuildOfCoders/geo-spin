import {useFavorites} from '../favorites/context';
import {destinationKey} from '../favorites/storage';
export default function SaveDestination({name}){
  const {favorites,toggle,storageError}=useFavorites();
  if(!name?.trim())return null;
  const saved=favorites.some(x=>destinationKey(x)===destinationKey(name));
  return <div className="save-control"><button type="button" className="save-destination" aria-pressed={saved} onClick={()=>toggle(name)}>{saved?'♥ Saved destination':'♡ Save destination'}</button>{storageError&&<small role="status">Saved for this session only; browser storage is unavailable.</small>}</div>;
}
