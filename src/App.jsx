import './App.css'
import FirstPage from './components/FirstPage/FirstPage'
import SecondPage from './components/SecondPage/SecondPage'
import ThirdPage from './components/ThirdPage/ThirdPage'
import { Routes, Route } from 'react-router-dom'
import { FormProvider } from './components/context/FormContext'

function App() {
  return (
    <FormProvider>
      <Routes>
        <Route path='/' element={ <FirstPage /> } />
        <Route path='/secondpage' element={ <SecondPage /> } />
        <Route path='/thirdpage' element={ <ThirdPage /> } />
      </Routes>
    </FormProvider>
  )
}

export default App
