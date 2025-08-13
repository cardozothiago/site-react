import {BrowserRouter, Routes, Route, Navigate} from  'react-router'
export const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/home' element={<>Teste Home</>}/>
                <Route path='/about' element={<>Teste About</>}/>
                <Route path='/' element={<Navigate to='/home'/>}/>
                <Route path='*' element={<>Teste error 404</>}/>
            </Routes>
        </BrowserRouter>
    )
}