import React, { useState } from 'react';
import LandingPageModern from './LandingPageModern.jsx';
import HaraAnalyzer from './HaraAnalyzer.jsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' или 'analyzer'

  return (
    <>
      {currentPage === 'landing' ? (
        <LandingPageModern onStartAnalysis={() => setCurrentPage('analyzer')} />
      ) : (
        <HaraAnalyzer onBackToHome={() => setCurrentPage('landing')} />
      )}
    </>
  );
}
