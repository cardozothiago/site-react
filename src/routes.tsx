import {BrowserRouter, Routes, Route, Navigate} from  'react-router'
import {Home} from './Pages/Home'
export const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/home' element={<Home/>}/>
                <Route path='/about' element={<>Teste About</>}/>
                <Route path='/' element={<Navigate to='/home'/>}/>
                <Route path='*' element={<>Teste error 404</>}/>
            </Routes>
        </BrowserRouter>
    )
}