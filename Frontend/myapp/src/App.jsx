import { useEffect, useState } from 'react'
import Home from './pages/Home'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from './Components/Navbar';

function App() {
  const [jokes, SetJokes]=useState([])


//   useEffect(() => {
//   axios.get("http://localhost:3000/api/user/jokes")
//     .then((response) => {
//       SetJokes(response.data);
//     })
//     .catch((error) => {
//       console.log(error);
//     });
// }, []);
 
  return (

  <BrowserRouter>
  <Navbar/>
  <Routes>
  <Route path='/' element={<Home/>} />
  <Route path='/signIn' element={<SignIn/>} />
  <Route path='/signUp' element={<SignUp/>} /> 
    </Routes>
  
  </BrowserRouter>
  
  
  
  )
}

export default App
