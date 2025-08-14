import {BrowserRouter, Routes, Route, Navigate} from  'react-router'
import {Home} from './Pages/Home/Home'
import {About} from './Pages/About/About'
export const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/home' element={<Home/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/' element={<Navigate to='/home'/>}/>
                <Route path='*' element={<>Teste error 404</>}/>
            </Routes>
        </BrowserRouter>
    )
}