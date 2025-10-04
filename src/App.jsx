import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import "../server"
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About'
import Vans from './pages/vans/Vans'
import VanDetail from './pages/vans/VanDetail'

function App() {

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' >
          <Route index element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='vans' >
            <Route index element={<Vans />} />
            <Route path=':id' element={<VanDetail />} />
          </Route>
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
