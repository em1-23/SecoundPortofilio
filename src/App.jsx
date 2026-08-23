import React from 'react'
import Header from './Pages/Header.jsx'
import About from './Pages/About.jsx'
import ProjectsAndExp from './Pages/ProjectsAndExp.jsx'
import TechUsed from './Pages/TechUsed.jsx'
import BuiltWebsite from './Pages/BuiltWebsite.jsx'
import Footer from './Pages/Footer.jsx'

import { BrowserRouter , Routes , Route , Link } from 'react-router-dom'

function Apps(){
  return(
    <div>
      <Header />
      <About />
      <ProjectsAndExp />
      <TechUsed />
      <BuiltWebsite />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={Apps()} />
      </Routes>
    </BrowserRouter>
  )
}

export default App