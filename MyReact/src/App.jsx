import { useState } from 'react'
import Navbar from './components/Navbar';
import './App.css'
import Sidebar from './components/Sidebar';
import Content from './components/Content';

function App() {
  return (
    <div>
      <Navbar />
      <Sidebar />
      <Content />
    </div>
  )
}

export default App
