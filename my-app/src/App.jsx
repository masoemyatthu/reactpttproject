import React from 'react';
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

import HomePage from './pages/HomePage';
import ClientsPage from './pages/ClientsPage';
import AboutPage from './pages/AboutPage';
import SoftwarePage from './pages/SoftwarePage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage.jsx';
import SignupPage from './pages/SignupPage.jsx';

function App() {

  return (
    <div className="App">

      <Navbar />

      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/clients' element={<ClientsPage />} />
        <Route path='/abouts' element={<AboutPage />} />
        <Route path='/softwares' element={<SoftwarePage />} />
        <Route path='/pricings' element={<PricingPage />} />
        <Route path='/contacts' element={<ContactPage />} />
        <Route path='/signups' element={<SignupPage />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
