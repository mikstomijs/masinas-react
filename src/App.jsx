import { Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import Cars from './pages/Cars'
import CarDetail from './pages/CarDetail'
import CarCreate from './pages/CarCreate'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Cars />} />
        <Route path="/cars/create" element={<CarCreate />} />
        <Route path="/cars/:id" element={<CarDetail />} />
        <Route path="/cars/:id/edit" element={<CarEdit />} />
      </Routes>
    </>
  )
}

export default App