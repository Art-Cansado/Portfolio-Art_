import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import About from './pages/About.jsx'
import GitHub from './pages/GitHub.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return <Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="projetos" element={<Projects />} />
    <Route path="projetos/:slug" element={<ProjectDetail />} />
    <Route path="sobre" element={<About />} />
    <Route path="github" element={<GitHub />} />
    <Route path="contato" element={<Contact />} />
    <Route path="*" element={<NotFound />} />
  </Route></Routes>
}
