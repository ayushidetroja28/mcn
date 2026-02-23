import React, { useState, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import ProfessionalSessionLayout from '../../components/ProfessionalSessionLayout'
import Pending from './Pending'
import Upcoming from './Upcoming'
import Past from './Past'
import Details from '../Sessions/Past/Details'
import Cancelled from './Cancelled'
import CepList from './CEP'
import CepUpdateItem from './CEP/CepUpdateItem'
import QuestionBank from './QuestionBank'

const ProfessionalSessions = () => {
    const location = useLocation();
    const [active, setActive] = useState();

    useEffect(() => {
        if (location.pathname.includes("interview")) {
            setActive(0);
        } else if (location.pathname.includes("mentor")) {
            setActive(1);
        } else {
            setActive(2);
        }
    }, [location])

    const value = [
        {
            nav: {
                nav_head: "Interview", side_nav: [{
                    name: "Question Bank",
                    to: "/pro/interview/question-bank"
                }, {
                    name: "Pending Interviews",
                    to: "/pro/interview/pending"
                }, {
                    name: "Cancelled/Reject Interviews",
                    to: "/pro/interview/cancelled"
                }, {
                    name: "Upcoming Interviews",
                    to: "/pro/interview/upcoming"
                }, {
                    name: "Past Interviews",
                    to: "/pro/interview/past"
                }]
            },
            pending: {
                head: "Pending Interviews",
                by: "Interview by",
                session: "Interview",
                reject_modal_title: "Interview Reject Confirmation",
                reject_modal_description: "Are you sure you want to reject the interview?",
                accept_modal_title: "Interview Accept Confirmation",
                accept_modal_description: "Choose time slot you are available.",
                type: "interview",
                api_main_route: "/interview-requests",
            },
            cancelled: {
                head: "Cancelled/Reject Interviews",
                by: "Interview by",
                session: "Interview",
                type: "interview",
                api_main_route: "/interview-requests",
            },
            upcoming: {
                head: "Upcoming Interviews",
                by: "Interview by",
                session: "Interview",
                type: "interview",
                api_main_route: "/interview-requests",
            },
            past: {
                head: "Past Interviews",
                by: "Interview by",
                session: "Interview",
                type: "interview",
                path: "/pro/interview/past/details",
                api_main_route: "/interview-requests",
            },
            details: {
                breadcrumbs: ["Interview", "Past Interview", "Interview Details"],
                summary_head: "Interviewer Summary",
                date: "Interview Date",
                time: "Interview Time",
                feedback_title: "Feedback for Interviewer",
                feedback_msg: "Interviewer was good. He asked relevent questions. And his communication was quiet impressive.",
                type: "interview",
                api_main_route: "/interview-requests",
            },
        },
        {
            nav: {
                nav_head: "Mentor Session", side_nav: [{
                    name: "Pending Sessions",
                    to: "/pro/mentor/pending"
                }, {
                    name: "Cancelled/Reject Sessions",
                    to: "/pro/mentor/cancelled"
                }, {
                    name: "Upcoming Sessions",
                    to: "/pro/mentor/upcoming"
                }, {
                    name: "Past Sessions",
                    to: "/pro/mentor/past"
                }]
            },
            pending: {
                head: "Pending Sessions",
                by: "Session by",
                session: "Session",
                reject_modal_title: "Session Reject Confirmation",
                reject_modal_description: "Are you sure you want to reject this session?",
                accept_modal_title: "Session Accept Confirmation",
                accept_modal_description: "Choose time slot you are available.",
                type: "mentor",
                api_main_route: "/mentoring-requests",
            },
            cancelled: {
                head: "Cancelled/Reject Sessions",
                by: "Session by",
                session: "Session",
                type: "mentor",
                api_main_route: "/mentoring-requests",
            },
            upcoming: {
                head: "Upcoming Sessions",
                by: "Session by",
                session: "Session",
                type: "mentor",
                api_main_route: "/mentoring-requests",
            },
            past: {
                head: "Past Sessions",
                by: "Session by",
                session: "Session",
                type: "mentor",
                path: "/pro/mentor/past/details",
                api_main_route: "/mentoring-requests",
            },
            details: {
                breadcrumbs: ["Mentor Session", "Past Sessions", "Mentor Session Details"],
                summary_head: "Mentor Summary",
                date: "Mentor Session Date",
                time: "Mentor Session Time",
                feedback_title: "Feedback for Mentor",
                feedback_msg: "Mentor was good. He asked relevent questions. And his communication was quiet impressive.",
                type: "mentor",
                api_main_route: "/mentoring-requests",
            },
        },
        {
            nav: {
                nav_head: "Coach Session", side_nav: [{
                    name: "Pending Sessions",
                    to: "/pro/coach/pending"
                }, {
                    name: "Cancelled/Reject Sessions",
                    to: "/pro/coach/cancelled"
                }, {
                    name: "Upcoming Sessions",
                    to: "/pro/coach/upcoming"
                }, {
                    name: "Past Sessions",
                    to: "/pro/coach/past"
                }]
            },
            pending: {
                head: "Pending Sessions",
                by: "Session by",
                session: "Session",
                reject_modal_title: "Session Reject Confirmation",
                reject_modal_description: "Are you sure you want to reject this session?",
                accept_modal_title: "Session Accept Confirmation",
                accept_modal_description: "Choose time slot you are available.",
                type: "coach",
                api_main_route: "/coaching-requests",
            },
            cancelled: {
                head: "Cancelled/Reject Sessions",
                by: "Session by",
                session: "Session",
                type: "coach",
                api_main_route: "/coaching-requests",
            },
            upcoming: {
                head: "Upcoming Sessions",
                by: "Session by",
                session: "Session",
                type: "coach",
                api_main_route: "/coaching-requests",
            },
            past: {
                head: "Past Sessions",
                by: "Session by",
                session: "Session",
                type: "coach",
                path: "/pro/coach/past/details",
                api_main_route: "/coaching-requests",
            },
            details: {
                breadcrumbs: ["Coach Session", "Past Sessions", "Coach Session Details"],
                summary_head: "Coach Summary",
                date: "Coach Session Date",
                time: "Coach Session Time",
                feedback_title: "Feedback for Coach",
                feedback_msg: "Coach was good. He asked relevent questions. And his communication was quiet impressive.",
                type: "coach",
                api_main_route: "/coaching-requests",
            },
        },
    ]

    return (
        <Routes>
            <Route element={<ProfessionalSessionLayout data={value?.[active]?.nav} />}>
                <Route path="/cep" element={<CepList />} />
                <Route path="/question-bank/*" element={<QuestionBank />} />
                <Route path="/cep/:id" element={<CepUpdateItem />} />
                <Route path="/cep/:id" element={<CepUpdateItem />} />
                <Route path="/pending" element={<Pending data={value?.[active]?.pending} />} />
                <Route path="/cancelled" element={<Cancelled data={value?.[active]?.cancelled} />} />
                <Route path="/upcoming" element={<Upcoming data={value?.[active]?.upcoming} />} />
                <Route path="/past" element={<Past data={value?.[active]?.past} />} />
                <Route
                    path="/past/details/:id"
                    element={<Details data={value?.[active]?.details} />}
                />
            </Route>
        </Routes>
    )
}

export default ProfessionalSessions