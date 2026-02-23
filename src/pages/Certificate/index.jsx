import React from 'react'
import { Route, Routes } from 'react-router-dom'
import CertificateLayout from '../../components/CertificateLayout'
import OverView from './OverView'
import ActivityCertificate from './ActivityCertificate'


const Certificate = () => {
    return (
        <Routes>
            <Route element={<CertificateLayout />}>
                <Route path="/*" index element={<OverView />} />
                <Route path="/overview/:id" element={<ActivityCertificate />} />
            </Route>
        </Routes>
    )
}

export default Certificate