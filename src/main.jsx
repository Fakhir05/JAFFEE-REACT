// Import React library
import React from 'react';

// Import createRoot to render the React application
import { createRoot } from 'react-dom/client';

// Import the main App component
import App from './App';

// Import the CSS stylesheet
import './style.css';


// Find the root element in index.html
// Render the App component inside the root element

createRoot(document.getElementById('root')).render(
    <App />
);