import React from 'react';
import { BrowserRouter as Router, Route } from 'react-router-dom';
import { ContactPage } from './pages/ContactPage';

export function Routes() {
  return (
    <Router>
      <Route path='/contact' render={() => <ContactPage />} />
    </Router>
  );
}
