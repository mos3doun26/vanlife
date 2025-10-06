import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import "../server"
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About'
import Vans from './pages/vans/Vans'
import VanDetail from './pages/vans/VanDetail'
import HostLayout from './components/HostLayout'
import Dashboard from './pages/host/Dashboard'
import Income from './pages/host/Income'
import HostVans from './pages/host/HostVans'
import Reviews from './pages/host/Reviews'
import VanHostDetail from './pages/host/VanHostDetail'
import Details from './pages/host/Details'
import Pricing from './pages/host/Pricing'
import Photos from './pages/host/Photos'
import NotFound from './components/NotFound'
import Login from './pages/Login'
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
          <Route path='host' element={<HostLayout />}>
            <Route index element={<Dashboard />} />
            <Route path='income' element={<Income />} />
            <Route path='vans' element={<HostVans />} />
            <Route path='vans/:id' element={<VanHostDetail />} >
              <Route index element={<Details />} />
              <Route path='pricing' element={<Pricing />} />
              <Route path='photos' element={<Photos />} />
            </Route>
            <Route path='reviews' element={<Reviews />} />
          </Route>
          <Route path='login' element={<Login />} />
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
