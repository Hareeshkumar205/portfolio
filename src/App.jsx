import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'

function App() {
  return (
    <>
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      <Header />
      
      <main>
        <Hero />
        <Experience />
        <Projects />
      </main>

      <footer className="glass-panel" style={{ textAlign: 'center', padding: '2rem', marginTop: '4rem', borderRadius: 0, borderBottom: 'none', borderLeft: 'none', borderRight: 'none' }}>
        <p className="text-secondary">© 2026 Hareesh Kumar Jallu. Built with React & Vite.</p>
      </footer>
    </>
  )
}

export default App
