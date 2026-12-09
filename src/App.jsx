import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { Footer } from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SearchHubPage from './pages/SearchHubPage';
import LocationDetails from './pages/LocationDetails';
import FactsPage from './pages/FactsPage';
import AttractionsPage from './pages/AttractionsPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'leaflet/dist/leaflet.css';
import './App.css';

export default function App(){
  return <BrowserRouter><div className="app-container"><a className="skip-link" href="#main-content">Skip to content</a><Header/><div className="main-wrapper"><Sidebar/><main className="main-content" id="main-content" tabIndex={-1}><Routes>
  <Route path="/" element={<HomePage/>}/>
  <Route path="/about" element={<AboutPage/>}/>
  <Route path="/search/:searchTerm/:section?" element={<SearchHubPage/>}/>
  <Route path="/weather" element={<Navigate to="/search/Portland/weather" replace/>}/>
  <Route path="/location/:id?" element={<LocationDetails/>}/>
  <Route path="/facts" element={<FactsPage/>}/>
  <Route path="/attractions" element={<AttractionsPage/>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></main></div><Footer/></div></BrowserRouter>;
}
