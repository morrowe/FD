import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Header from './Header/Header.tsx';
import Footer from './Footer/Footer.tsx';
import Home from './Home/Home.tsx';

function App() {

  return (
    <>
      <BrowserRouter>
        <Header />
          <Routes>
            <Route index path="/" element={<Home />} />
          </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
