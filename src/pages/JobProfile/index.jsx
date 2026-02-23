import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ProfileLayout } from '../../components';
import JobProfiles from './JobProfiles';

const JobProfile = () => {
    const location = useLocation();
    return (
        <Routes>
            <Route element={<ProfileLayout />}>
                {/* MCN --> Overview Routes */}
                <Route path="/" element={<JobProfiles />} />
            </Route>
        </Routes>
    )
}

export default JobProfile