
import { Route, Routes } from 'react-router-dom'
import './App.css'

import LoginPage from './pages/Login'
import Register from './pages/register'
import Chat from './pages/Chat'
import Dashboard from './pages/Dashboard'
function App() {
  

  return (
    <>

      <Routes>

       
       <Route path='/' element={<LoginPage/>}/>
       <Route path="/register" element={<Register/>}/>
       <Route path="/chat" element={<Chat/>}/>
       <Route path='/dashboard' element={<Dashboard/>}/>
      </Routes>

    </>
  )
}
export default App