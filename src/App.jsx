import {Routes,Route} from 'react-router'
import LogIn from './Components/LoginPage'
import SignIn from './Components/SignIn'
import { useEffect,useState } from 'react'
import { useNavigate } from 'react-router'
import Home from './Components/Home'

function App() {

    const [userData, setUserData] = useState();

    useEffect(() => {
        const data = localStorage.getItem("userData");
        if (data) {
            setUserData(JSON.parse(data));
        }
    }, []);

    const navigate = useNavigate();

    return (
    
      <div>
       <Routes>
          <Route path='/' element={<Home userData={userData} />} />
          <Route path='/login' element={<LogIn setUserData={setUserData} />} />
          <Route path='/signin' element={<SignIn setUserData={setUserData} />} />

       </Routes>
      </div>
      
    
  )
}

export default App
