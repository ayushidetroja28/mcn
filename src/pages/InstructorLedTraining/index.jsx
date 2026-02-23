import { Route, Routes } from 'react-router-dom'
import InstructorLayout from '../../components/InstructorLayout'
import InstructorTrainingOverview from './InstructorTrainingOverview'
import JoinRoom from './JoinRoom'
import ScheduleTraining from './ScheduleTraining'
import DummyLayout from './DummyLayout'

const InstructorLedTraining = () => {
    return (
        <Routes>

            <Route element={<InstructorLayout />}>


                <Route
                    path="/overview"
                    element={<InstructorTrainingOverview />}
                />
                <Route
                    path="/schedule"
                    element={<ScheduleTraining />}
                />
            </Route>
            {/* <Route
                path="/room/:id"
                element={<DummyLayout />}
            /> */}
            <Route
                path="/room/:id"
                element={<JoinRoom />}
            />


        </Routes>
    )
}

export default InstructorLedTraining