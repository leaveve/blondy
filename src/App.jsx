import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header/Header.jsx';
import PageAccueil from './components/PageAccueil/PageAccueil.jsx';
import PageCatalogue from './components/PageCatalogue/PageCatalogue.jsx';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<PageAccueil />} />
        <Route path="/catalogue" element={<PageCatalogue />} />
      </Routes>
    </>
  );
}

export default App;