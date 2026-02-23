import React from 'react'
import { Route, Routes } from 'react-router-dom'
import TenantCoordinatorLayout from '../../components/TenantCoordinatorLayout/TenantCoordinatorLayout'
import './index.scss'
import PersonalInfo from './PersonalInfo'
import UserActivity from './UserActivity'

const TenantCoordinator = () => {

    return (
        <Routes>
            <Route element={<TenantCoordinatorLayout />}>
                <Route path="/personalInfo" index element={<PersonalInfo />} />
                <Route path="/personalInfo/edit" element={<PersonalInfo />} />
                <Route path="/personalInfo/add" element={<PersonalInfo />} />
                <Route path="/activity" element={<UserActivity />} />
            </Route>
        </Routes>
    )
}

export default TenantCoordinator