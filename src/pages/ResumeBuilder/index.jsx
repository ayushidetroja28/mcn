import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { ResumeBuilderLayout } from '../../components'
import ResumeBuilderInfo from './ResumeBuilderInfo'
import ResumeTemplateList from './ResumeTemplateList'
import ResumeAllTemplate from './ResumeAllTemplate'
import HtmlTemplate from './HtmlTemplate'
import './ResumeBuilder.scss'
const ResumeBuilder = () => {
    return (
        <>
            <Routes>
                <Route element={<ResumeBuilderLayout />}>
                    <Route path="/" index element={<ResumeBuilderInfo />} />
                    <Route path="/temp_list" element={<ResumeTemplateList />} />
                    <Route path="/temp_list/:id" element={<ResumeAllTemplate />} />
                    <Route path="/dummy_temp" element={<HtmlTemplate />} />
                </Route>
            </Routes>

        </>
    )
}

export default ResumeBuilder