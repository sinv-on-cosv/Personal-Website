import {
  BrowserRouter,
  Routes,
  Route,
  NavLink
} from 'react-router-dom';

import Home from './pages/Home';
import Achievements from './pages/Achievements';
import Work from './pages/Work';
import Connect from './pages/Connect';
import './App.css';

function Navbar() {
  return (
    <nav className="navbar">

      <NavLink to="/" className="logo">
        TJ.
      </NavLink>

      <div className="nav-links">

        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/achievements">
          Achievements
        </NavLink>

        <NavLink to="/work" className="work-btn">
          Projects & Experience
        </NavLink>

        <NavLink to="/connect" className="connect-btn">
          Let's connect ↗
        </NavLink>

      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/achievements"
          element={<Achievements />}
        />

        <Route path="/work" element={<Work />} />

       <Route path="/connect" element={<Connect />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;