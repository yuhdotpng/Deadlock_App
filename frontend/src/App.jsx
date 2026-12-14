import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Home from './pages/Home';
import ItemPage from './pages/Items'
import Header from './components/Header';
import BuildPage from './pages/Builds'
import Favorites from './pages/Favorites';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function App() {

  


  return (
    <Router>
      <div className="App">
        <div className='App-header'>
          <Header />
        </div>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/items" element= {<ItemPage/>} />
        <Route path="/builds" element= {<BuildPage/>} />
        <Route path='/favorites' element= {<Favorites />} />
      </Routes>
      </div>
    </Router>
  )
}

export default App