import { Route, Routes } from 'react-router-dom';
import './App.css'
import AuthPage from './Pages/AuthPage/AuthPage';
import UserPage from './Pages/UserPage/UserPage';

const App = () => {
  return (
    <Routes>
      <Route path='/' element = {<AuthPage />}/>
      <Route path='/user' element = {<UserPage />}/>
    </Routes>
  );
}

export default App
