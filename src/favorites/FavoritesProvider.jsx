import {useEffect,useState} from 'react';
import {FavoritesContext} from './context';
import {readFavorites,toggleDestination,STORAGE_KEY} from './storage';
export default function FavoritesProvider({children}) {
  const [favorites,setFavorites] = useState(() => {
    try { return readFavorites(window.localStorage); } catch { return []; }
  });
  const [storageError,setStorageError] = useState(false);
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY,JSON.stringify(favorites)); }
    catch { setStorageError(true); }
  },[favorites]);
  const toggle = name => setFavorites(items => toggleDestination(items,name));
  return <FavoritesContext.Provider value={{favorites,toggle,storageError}}>{children}</FavoritesContext.Provider>;
}
