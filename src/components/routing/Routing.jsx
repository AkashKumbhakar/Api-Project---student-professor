import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Login from '../Login'
import Registration from '../Registration'
import Dashboard from '../Dashboard'
import StreamAdd from '../StreamAdd'
import StreamEdit from '../StreamEdit'
import StreamDescUpdate from '../StreamDescUpdate'


const Routing = () => {
  return (
    <Router>
        <Routes>
            <Route path='/' element={<Login></Login>}></Route>
            <Route path='/registration' element={<Registration></Registration>}></Route>
            <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
            <Route path='/addStream' element={<StreamAdd></StreamAdd>}></Route>
            <Route path='/editStream/:id' element={<StreamEdit></StreamEdit>}></Route>
            <Route path='/updateStream/:id' element={<StreamDescUpdate></StreamDescUpdate>}></Route>
        </Routes>
    </Router>
  )
}

export default Routing