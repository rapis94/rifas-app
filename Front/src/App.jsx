
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Dashboard from './Pages/Dashboard'
import Login from './Pages/Login'
import LoginContextProvider, { LoginContext } from './context/LoginContext'
function App() {

  return (
    <div className='w-full'>
      <BrowserRouter>
        <LoginContextProvider>
          <Routes>
            <Route element={<Login></Login>} path='/' />
            <Route element={<Dashboard></Dashboard>} path='/dashboard/*' />
          </Routes>
        </LoginContextProvider>
      </BrowserRouter>
    </div>
  )
}

export default App
