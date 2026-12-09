import {lazy,Suspense} from 'react';
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import {Footer} from './components/Footer';
import LoadingState from './components/LoadingState';
import FavoritesProvider from './favorites/FavoritesProvider';
import HomePage from './pages/HomePage';
import './App.css';
const AboutPage=lazy(()=>import('./pages/AboutPage'));
const SearchHubPage=lazy(()=>import('./pages/SearchHubPage'));
const LocationDetails=lazy(()=>import('./pages/LocationDetails'));
const FactsPage=lazy(()=>import('./pages/FactsPage'));
const AttractionsPage=lazy(()=>import('./pages/AttractionsPage'));
const FavoritesPage=lazy(()=>import('./pages/FavoritesPage'));
export default function App(){
  return <FavoritesProvider><BrowserRouter><div className="app-container"><a className="skip-link" href="#main-content">Skip to content</a><Header/><div className="main-wrapper"><Sidebar/><main className="main-content" id="main-content" tabIndex={-1}><Suspense fallback={<LoadingState/>}><Routes>
  <Route path="/" element={<HomePage/>}/>
  <Route path="/about" element={<AboutPage/>}/>
  <Route path="/search/:searchTerm/:section?" element={<SearchHubPage/>}/>
  <Route path="/weather" element={<Navigate to="/search/Portland/weather" replace/>}/>
  <Route path="/location/:id?" element={<LocationDetails/>}/>
  <Route path="/facts" element={<FactsPage/>}/>
  <Route path="/attractions" element={<AttractionsPage/>}/>
  <Route path="/favorites" element={<FavoritesPage/>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></Suspense></main></div><Footer/></div></BrowserRouter></FavoritesProvider>;
}
