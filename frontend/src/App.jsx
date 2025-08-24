import { useState } from 'react'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SuperheroesList from './components/SuperheroesList';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<SuperheroesList />} />
      </Routes>
    </Router>
  )
}

export default App
