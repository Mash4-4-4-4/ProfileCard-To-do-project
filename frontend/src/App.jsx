import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom";
import ProfilePage from "./pages/ProfilePage.jsx";
import EditProfilePage from "./pages/EditProfilePage.jsx"
const App = () => {
  return (
       <BrowserRouter>
       <Routes>
        <Route path='/' element={<ProfilePage/>}></Route>
        <Route path='/edit' element={<EditProfilePage/>}></Route>
       </Routes>      
       </BrowserRouter>
   )
}

export default App