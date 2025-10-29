import Home from './pages/index.jsx';
import HomeInsurance from './pages/HomeInsurance.jsx';
import AutoInsurance from './pages/AutoInsurance.jsx';
import LifeInsurance from './pages/LifeInsurance.jsx';
import BusinessInsurance from './pages/BusinessInsurance.jsx';
import FAQ from './pages/FAQ.jsx';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';
import { Route, Routes, BrowserRouter } from 'react-router-dom';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/home-insurance" element={<HomeInsurance />}/>
        <Route path="/auto-insurance" element={<AutoInsurance />}/>
        <Route path="/life-insurance" element={<LifeInsurance />}/>
        <Route path="/business-insurance" element={<BusinessInsurance />}/>
        <Route path="/faq" element={<FAQ />}/>
        <Route path="/contact" element={<Contact />}/>
        <Route path="/about" element={<About />}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;