import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'
import Navbar from './public/components/Navbar'
import Footer from './public/components/Footer'
import Gamepost from './public/pages/Games/Gamepost'
import BlogPostPage from './public/pages/Blogs/BlogPostPage'
import BlogDescPage from './public/pages/Blogs/BlogDescPage'
import Inputblog from './public/pages/Blogs/inputblog'
import Gamepage from './public/pages/Games/Games'
import AdminDash from './admin/pages/AdminDash'
import AboutMain from './public/pages/About/About'
import ContactPage from './public/pages/Contact/Contact'
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public Routes */}

        <Route path="/" element={<Gamepage />} />
        <Route path="/about" element={<AboutMain />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog/:id" element={<BlogDescPage />} />
        <Route path="/blogpost" element={<BlogPostPage />} />
        <Route path="/game/:slug" element={<Gamepost />} />
        <Route path="/inputblog" element={<Inputblog />} />


        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDash />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
