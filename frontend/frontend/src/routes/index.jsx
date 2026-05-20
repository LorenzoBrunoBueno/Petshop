import {Routes, Route} from 'react-router-dom'
import Login from '../pages/login'
import Dashboard from '../pages/dashboard'
import PrivateRoute from './PrivateRoutes'
import OwnersPage from '../pages/owner'
import PetsPage from '../pages/pets'

export default function AppRoutes(){
    return(
        <Routes>
            <Route path='/' element={<Login/>}/>
            <Route path='/dashboard' element={
                    <PrivateRoute>
                        <Dashboard/>
                    </PrivateRoute>
                }></Route>
            <Route path='/Pets' element={
                <PrivateRoute>
                    <PetsPage/>
                </PrivateRoute>
            }></Route>
            <Route path='/Owners' element={
                <PrivateRoute>
                    <OwnersPage/>
                </PrivateRoute>
            }></Route>
        </Routes>
    )
}