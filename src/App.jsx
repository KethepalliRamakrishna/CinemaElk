import {Routes,Route} from 'react-router'
import './App.css'
import Login from './Components/LoginPage'
function App() {
  

  return (
    
      <div>
       <Routes>
          <Route path='/login' element={<Login />} />
       </Routes>
      </div>
      
    
  )
}

export default App
