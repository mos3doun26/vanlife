import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import "../server"
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About'
import Vans from './pages/Vans'

function App() {

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' >
          <Route index element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='vans' element={<Vans />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
