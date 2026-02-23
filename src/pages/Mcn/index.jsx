import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ProfileLayout } from '../../components'
import OverView from './OverView/OverView'
import Assignments from "./Assignments/Assignments";
import FeedBack from "./FeedBack/FeedBack";
import Interviews from "./Interviews/Interviews";
import Projects from "./Projects/Projects";
import Recommendations from "./Recommendations/Recommendations";
import Tests from "./Tests/Tests";
import Trainings from "./Trainings/Trainings";

const Mcn = () => {
    const location = useLocation();
    return (
        <Routes>
            <Route element={<ProfileLayout />}>
                {/* MCN --> Overview Routes */}
                <Route path="/overView" element={<OverView />} />

                {/* MCN --> Trainings Routes */}
                <Route path="/trainings" element={<Trainings />} />
                <Route path="/tests" element={<Tests />} />
                <Route path="/interviews" element={<Interviews />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/feedback" element={<FeedBack />} />
                <Route path="/assignments" element={<Assignments />} />
                <Route path="/recommendations" element={<Recommendations />} />
            </Route>
        </Routes>
    )
}

export default Mcn