import React, { useState } from 'react';
import LandingPage from './LandingPage.jsx';
import HaraAnalyzer from './HaraAnalyzer.jsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' или 'analyzer'

  return (
    <>
      {currentPage === 'landing' ? (
        <LandingPage onStartAnalysis={() => setCurrentPage('analyzer')} />
      ) : (
        <HaraAnalyzer onBackToHome={() => setCurrentPage('landing')} />
      )}
    </>
  );
}
