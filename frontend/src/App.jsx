import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./screens/Login"
import AdminHome from "./screens/AdminHome"
import StudentHome from "./screens/StudentHome"

function App() {        
  return (
    <BrowserRouter>             
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/student" element={<StudentHome />} />
      </Routes>
    </BrowserRouter>  
  )
}

export default App     