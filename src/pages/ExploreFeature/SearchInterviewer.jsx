import React, { useState } from 'react';
import ListInterviewer from './ListInterviewer';
import ScheduleStepForm from './ScheduleStepForm';

const SearchInterviewer = ({ type, search, setCurrentPage, currentPage, callSearchAPI }) => {

    const [value, setValue] = useState();
    const [module, setModule] = useState("list");
    let interviewerData = type === "interview" ? {
        type: "interview", details_title: "Interviewer Details", session: "Interview", api_main_route: '/interview-requests', schedule_btn_name: 'SCHEDULE INTERVIEW', schedule_confirmation_modal_title: 'Interview Schedule Confirmation', session_name: 'Interview'
    } : type === "mentor" ? {
        type: "mentor", details_title: "Mentor Details", session: "Session", api_main_route: '/mentoring-requests', schedule_btn_name: 'SCHEDULE SESSION', schedule_confirmation_modal_title: 'Mentor Session Schedule Confirmation', session_name: 'Mentor Session'
    } : type === "coach" ? {
        type: "coach", details_title: "Coach Details", session: "Session", api_main_route: '/coaching-requests', schedule_btn_name: 'SCHEDULE SESSION', schedule_confirmation_modal_title: 'Coach Session Schedule Confirmation', session_name: 'Coach Session'
    } : {
        type: "interview", details_title: "Interviewer Details", session: "Interview", api_main_route: '/interview-requests', schedule_btn_name: 'SCHEDULE INTERVIEW', schedule_confirmation_modal_title: 'Interview Schedule Confirmation', session_name: 'Interview'
    }
    return (
        <>
            {module === "list" ? <ListInterviewer setValue={setValue} data={interviewerData} setModule={setModule} search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} /> : <ScheduleStepForm setModule={setModule} data={interviewerData} value={value ? value : {}} />}
        </>
    )
}

export default SearchInterviewer