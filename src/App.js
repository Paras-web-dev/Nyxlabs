import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Hero from './pages/components/dashboard/hero';
import About from './pages/components/dashboard/about';
import Service from './pages/components/dashboard/service';
import Contact from './pages/components/dashboard/contact';
import Form from './pages/components/dashboard/form';
import DashTable from './pages/DashTable';
import { TechMarquee, Testimonials, GlowCTA } from './pages/components/dashboard/sections';

/* Full homepage with all sections */
function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <Testimonials />
      <GlowCTA />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/login" element={<Navigate to="/home" replace />} />
      <Route path="/register" element={<Navigate to="/home" replace />} />

      <Route path="/home" element={<Home />}>
        <Route index element={<HomePage />} />
        <Route path="/home/about" element={<About />} />
        <Route path="/home/service" element={<Service />} />
        <Route path="/home/contact" element={<Contact />} />
        <Route path="/home/form" element={<Form />} />
        <Route path="/home/table" element={<DashTable />} />
      </Route>
    </Routes>
  );
}

export default App;
