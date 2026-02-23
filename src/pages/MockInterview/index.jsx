import { Route, Routes } from 'react-router-dom'
import MockInterviewLayout from '../../components/MockInterviewLayout'
import './index.scss'
import ResumeUpload from './ResumeUpload'
import MockInterviewScreen from './MockInterviewScreen'
import MockInterviewInitPage from './MockInterviewInitPage'

const MockInterview = () => {
    return (
        <Routes>
            <Route path="/init" element={<MockInterviewInitPage />} />
            <Route element={<MockInterviewLayout />}>
                <Route path="/" index element={<ResumeUpload />} />
            </Route>
        </Routes>
    )
}

export default MockInterview