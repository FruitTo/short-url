import './App.css';
import HomePage from './pages/HomePage';
import CreateURL from './pages/CreatURL';
import History from './pages/History';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage/>}></Route>
        <Route path='/create-url' element={<CreateURL/>}></Route>
        <Route path='/history-url' element={<History/>}></Route>
      </Routes>
    </>
  )
}

export default App
