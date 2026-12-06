import {Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from "./pages/Home"
import Blog from './pages/Blog'
import BlogDetails from './pages/BlogDetails'
import NotFound from './pages/NotFound'
import About from './pages/About'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:id" element={<BlogDetails />} />
      <Route path="*" element={<NotFound />} />
       <Route path='/about' element={<About />} /> 
    </Route>
    </Routes>
  )
}

export default App