import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'
import Resume from './pages/Resume'

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-ink text-zinc-300 flex flex-col justify-between font-sans">
        {/* Fixed ambient background: drifting gold/ember glows + subtle grid */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 left-1/4 w-[38rem] h-[38rem] rounded-full bg-gold/10 blur-[120px] animate-drift"></div>
          <div className="absolute -bottom-48 right-1/5 w-[32rem] h-[32rem] rounded-full bg-ember/10 blur-[120px] animate-drift [animation-delay:-8s]"></div>
          <div className="absolute inset-0 bg-grid opacity-70"></div>
        </div>

        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/resume" element={<Resume />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
