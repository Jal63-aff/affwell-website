import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
import ProductReview from './pages/ProductReview';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';

// Simple ScrollToTop component to ensure pages start at top on navigation
const ScrollToTopComponent = () => {
  const { pathname } = React.useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// We need to wrap ScrollToTop in Router, so we'll do it inside AppContent or just inside Router in App
// But wait, I can't use useLocation outside Router.
// I'll create a separate file for ScrollToTop or just define it here and use it inside Router.
// Let's define it properly.

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/review/:id" element={<ProductReview />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
