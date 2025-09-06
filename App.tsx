
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hub from './pages/Hub';
import PicksNFL from './pages/PicksNFL';
import Leaderboards from './pages/Leaderboards';
import Profile from './pages/Profile';
import Rules from './pages/Rules';
import Feedback from './pages/Feedback';
import ToastContainer from './components/ToastContainer';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-charcoal text-white font-sans min-h-screen">
        <Header />
        <main className="max-w-6xl mx-auto p-4 pb-20">
          <Routes>
            <Route path="/" element={<Hub />} />
            <Route path="/picks-nfl" element={<PicksNFL />} />
            <Route path="/leaderboards" element={<Leaderboards />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/feedback" element={<Feedback />} />
          </Routes>
        </main>
        <ToastContainer />
      </div>
    </HashRouter>
  );
};

export default App;
