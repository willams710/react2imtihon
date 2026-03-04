import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer/Footer'
import Pick from './Pick'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Signup from './pages/Signup/Signup'
import Home from './pages/HomePage/Home/Home'
import Error from './pages/ErrorPage/Error'

function App() {

  return (
    <div className="container">
     <Pick />
     <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='*' element={<Error />} />
     </Routes>
     <Footer  />
    </div>
  )
}

export default App
