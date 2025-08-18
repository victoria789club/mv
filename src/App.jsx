// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Import other components for your main routes here
import AdminRoutes from './routes/AdminRoutes'; // Import AdminRoutes component

function App() {
  return (
    <Router>
      <Routes>
        {/* Add your main routes here */}
        {/* <Route path="/" element={<Home />} /> */}
        {/* <Route path="/about" element={<About />} /> */}

        {/* Admin Routes will be added here */}
        <Route path="/admin/*" element={<AdminRoutes />} /> {/* Add Route for AdminRoutes */}

      </Routes>
    </Router>
  );
}

export default App;