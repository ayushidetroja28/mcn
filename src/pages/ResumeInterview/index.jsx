import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ResumeTestLayout from '../../components/ResumeTestLayout'
import ResumeUpload from './ResumeUpload'
import ResumeTestQuestion from './ResumeTestQuestion'
import './index.scss';
import ScheduleResumeInterview from './ScheduleResumeInterview'
import Instruction from './Instruction'
import ResumeChat from './ResumeChat'

const ResumeInterview = () => {
    return (
        <Routes>
            <Route element={<ResumeTestLayout />}>
                <Route path="/" index element={<ResumeUpload />} />
                <Route path="/component" index element={<ResumeChat />} />
                <Route path="/schedule_resume_interview" element={<ScheduleResumeInterview />} />
                <Route path="/instruction/:id" element={<Instruction />} />
                <Route path="/interview/:id" element={<ResumeTestQuestion />} />
            </Route>
        </Routes>
    )
}

export default ResumeInterview