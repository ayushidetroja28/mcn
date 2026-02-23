import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ConnectionLayout from '../../components/ConnectionLayout'
import AddConnection from './AddConnection'
import ConnectionOverView from './ConnectionOverView'
import ConnectionRequest from './ConnectionRequest'

const Connection = () => {
    return (
        <Routes>
            <Route element={<ConnectionLayout />}>
                <Route path="/*" index element={<ConnectionOverView />} />
                <Route path="/overview/add" element={<AddConnection />} />
                <Route path="/request" element={<ConnectionRequest />} />
            </Route>
        </Routes>
    )
}

export default Connection