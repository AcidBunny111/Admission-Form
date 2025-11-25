import { useState } from 'react'
import './App.css'
import FirstPage from './components/FirstPage/FirstPage'
import {Routes, Route} from 'react-router-dom'
import SecondPage from './components/SecondPage/SecondPage'
import ThirdPage from './components/ThirdPage/ThirdPage'

function App() {
  return (
    <>

      <Routes>
        <Route path='/' element={ <FirstPage /> } />
        <Route path='/secondpage' element={ <SecondPage /> } />
        <Route path='/thirdpage' element={ <ThirdPage /> } />
      </Routes>
    </>
  )
}

export default App
