import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { InterviewLayout } from '../../components';
import Cancelled from './Cancelled';
import Feedback from "./Feedback";
import Overview from "./Overview";
import Past from './Past';
import Details from './Past/Details';
import ScheduleInterview from './ScheduleInterview';
import Start from './Start';
import StartCall from './Start/StartCall';
import "./styles.scss";
import GuestStream from './Start/GuestStream';
import StartAI from './StartAI';
import StartAICall from './StartAI/StartAICall';

const Sessions = () => {
    const location = useLocation();
    const [active, setActive] = useState();
    const value = [
        {
            nav: {
                nav_head: "Interview", side_nav: [{
                    name: "Overview",
                    to: "/interview/overview"
                }, {
                    name: "Cancelled/Reject Interviews",
                    to: "/interview/cancelled"
                }, {
                    name: "Past Interviews",
                    to: "/interview/past"
                }]
            },
            overview: [{
                head: "Overview",
                card_head: "Role of an Interviewer to achieve your career goal",
                card_details: ["Accurate Skill Assessment: The interviewer will accurately gauge your expertise by asking relevant and challenging questions that reflect real-world scenarios. This ensures your skills are thoroughly evaluated beyond theoretical knowledge.", "Tailored Feedback for Improvement: Interviews conducted by professionals provide insightful feedback specific to your technical field. This can guide you in improving key areas, sharpening your strengths, and identifying gaps in your knowledge."],
                card_end: "Hurry up! Take your first step and schedule an interview.",
                btn_name: "SCHEDULE INTERVIEW",
                session: "Interview",
                path: "/interview/schedule",
                api_main_route: "/interview-requests",
            }, {
                head: "Upcoming Interview",
                head_btn_name: "SCHEDULE INTERVIEW",
                by: "Interview by",
                cancel_session: "CANCEL INTERVIEW",
                recommended_head: "Recommended Interviewers",
                recommended_btn_name: "SELECT INTERVIEWER",
                total_session: "Total Interview Sessions",
                session: "Interview",
                achive_goal_text: "How the Interviewer help you achieve your Career Goal",
                cancel_modal_title: "Interview Cancellation Confirmation",
                cancel_modal_description: "Are you sure you want to cancel the interview?",
                type: "interview",
                path: "/interview/schedule",
                start_route: "/interview/start",
                api_main_route: "/interview-requests",
                rate_path: "interview_rating",
            }],
            schedule: {
                breadcrumbs: ["Interview", "Upcoming Interview", "Schedule Interview"],
                session: "Interview",
                session_name: "Interview",
                choose: "Choose Interviewer",
                choose_btn_name: "SELECT INTERVIEWER",
                details_title: "Interviewer Details",
                schedule_btn_name: "SCHEDULE INTERVIEW",
                schedule_confirmation_modal_title: "Interview Schedule Confirmation",
                type: "interview",
                api_main_route: "/interview-requests",
                api_session_taker_route: "/interviewers",
            },
            cancel: {
                head: "Cancelled / Reject Interviews",
                by: "Interview by",
                total_session: "Total Interview Sessions",
                session: "Interview",
                cancel_msg: "Here is your Cancelled Interview. Schedule interview for test your skills",
                type: "interview",
                api_main_route: "/interview-requests",
                rate_path: "interview_rating",
            },
            past: {
                head: "Past Interviews",
                by: "Interview by",
                total_session: "Total Interview Sessions",
                session: "Interview",
                path: "/interview/past/details",
                type: "interview",
                api_main_route: "/interview-requests",
                rate_path: "interview_rating",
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
                notes_route: "/interview-note-operation"
            },
            start_session: {
                head: "Interview Details",
                summary: "Interviewer Summary",
                msg: "The interview will be recorded for further assessment. Please ensure that the camera is on and the mike and speaker are working properly before you start the interview.",
                start_btn_name: "START INTERVIEW",
                start_msg: "Great you seem to be ready for the challenge now",
                path: "/interview/call",
                type: "interview",
                api_main_route: "/interview-requests",
            },
            call: {
                name: "Interview",
                name2: "Interviewer",
                type: "interview",
                api_main_route: "/interview-requests",
                notes_route: "/interview-note-operation",
                instance_id: "interview_instance_id"
            },
            feedback: {
                head: "Interview Details",
                summary: "Interviewer Summary",
                head_question: "How good was the Interviewer?",
                type: "interview",
                api_main_route: "/interview-requests",
            }
        },
        {
            nav: {
                nav_head: "Mentor Session", side_nav: [{
                    name: "Overview",
                    to: "/mentor/overview"
                }, {
                    name: "Cancelled/Reject Sessions",
                    to: "/mentor/cancelled"
                }, {
                    name: "Past Sessions",
                    to: "/mentor/past"
                }]
            },
            overview: [{
                head: "Overview",
                card_head: "Role of a Mentor to achieve your career goal",
                card_details: ["Build your network – Your mentor can offer an opportunity to expand your existing network of personal and professional contacts.", "Advance your career – A mentor helps you stay focused and on track in your career through advice, skills development, networking, and so on."],
                card_end: "Hurry up! Take your first step and schedule an Mentor Session.",
                btn_name: "SCHEDULE MENTOR SESSION",
                session: "Mentor Session",
                path: "/mentor/schedule",
                api_main_route: "/mentoring-requests",
            }, {
                head: "Upcoming Mentor Sessions",
                head_btn_name: "SCHEDULE SESSION",
                by: "Session by",
                cancel_session: "CANCEL SESSION",
                recommended_head: "Recommended Mentor",
                recommended_btn_name: "SELECT MENTOR",
                total_session: "Total Mentor Sessions",
                session: "Mentor Session",
                achive_goal_text: "How the Mentor help you achieve your Career Goal",
                cancel_modal_title: "Mentor Session Cancellation Confirmation",
                cancel_modal_description: "Are you sure you want to cancel the Session?",
                type: "mentor",
                path: "/mentor/schedule",
                start_route: "/mentor/start",
                api_main_route: "/mentoring-requests",
                rate_path: "mentor_rating",
            }],
            schedule: {
                breadcrumbs: ["Mentor Session", "Upcoming Mentor Session", "Schedule Mentor Session"],
                session: "Session",
                session_name: "Mentor Session",
                choose: "Choose Mentor",
                choose_btn_name: "SELECT MENTOR",
                details_title: "Mentor Details",
                schedule_btn_name: "SCHEDULE SESSION",
                schedule_confirmation_modal_title: "Mentor Session Schedule Confirmation",
                type: "mentor",
                api_main_route: "/mentoring-requests",
                api_session_taker_route: "/mentors",
            },
            cancel: {
                head: "Cancelled / Reject Sessions",
                by: "Session by",
                total_session: "Total Mentor Sessions",
                session: "Mentor Session",
                cancel_msg: "Here is your Cancelled Session. Schedule Session for test your skills",
                type: "mentor",
                api_main_route: "/mentoring-requests",
                rate_path: "mentor_rating",
            },
            past: {
                head: "Past Sessions",
                by: "Session by",
                total_session: "Total Mentor Sessions",
                session: "Mentor Session",
                type: "mentor",
                path: "/mentor/past/details",
                api_main_route: "/mentoring-requests",
                rate_path: "mentor_rating",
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
                notes_route: "/mentoring-note-operation"
            },
            start_session: {
                head: "Mentor Session Details",
                summary: "Mentor Summary",
                msg: "The session will be recorded for further assessment. Please ensure that the camera is on and the mike and speaker are working properly before you start the session.",
                start_btn_name: "START MENTOR SESSION",
                start_msg: "Great you seem to be ready for the Session now",
                type: "mentor",
                path: "/mentor/call",
                api_main_route: "/mentoring-requests",
            },
            call: {
                name: "Mentor Session",
                name2: "Mentor",
                type: "mentor",
                api_main_route: "/mentoring-requests",
                notes_route: "/mentoring-note-operation",
                instance_id: "instance_id"
            },
            feedback: {
                head: "Mentor Session Details",
                summary: "Mentor Summary",
                head_question: "How good was the Mentor?",
                type: "mentor",
                api_main_route: "/mentoring-requests",
            }
        },
        {
            nav: {
                nav_head: "Coach Session", side_nav: [{
                    name: "Overview",
                    to: "/coach/overview"
                }, {
                    name: "Cancelled/Reject Sessions",
                    to: "/coach/cancelled"
                }, {
                    name: "Past Sessions",
                    to: "/coach/past"
                }]
            },
            overview: [{
                head: "Overview",
                card_head: "Role of a Coach to achieve your career goal",
                card_details: ["A Coach will support, encourage and motivate you. A coach helps you keep your commitment to yourself by working with you to set goals, stay on track and meet your deadlines.", "A coach will help you figure out the strategies, actions, habits and routines that will help you reach your goals.", "A coach will listen, provide support and guidance, give you tips and tools. A coach becomes like a trusted friend who wants the best for you, and will help you get there."],
                card_end: "Hurry up! Take your first step and schedule an Coach Session.",
                btn_name: "SCHEDULE COACH SESSION",
                session: "Coach Session",
                path: "/coach/schedule",
                api_main_route: "/coaching-requests",
            }, {
                head: "Upcoming Coach Sessions",
                head_btn_name: "SCHEDULE SESSION",
                by: "Session by",
                cancel_session: "CANCEL SESSION",
                recommended_head: "Recommended Coaches",
                recommended_btn_name: "SELECT COACH",
                total_session: "Total Coach Sessions",
                session: "Coach Session",
                achive_goal_text: "How the Coach help you achieve your Career Goal",
                cancel_modal_title: "Coach Session Cancellation Confirmation",
                cancel_modal_description: "Are you sure you want to cancel the Session?",
                type: "coach",
                path: "/coach/schedule",
                start_route: "/coach/start",
                api_main_route: "/coaching-requests",
                rate_path: "coach_rating",
            }],
            schedule: {
                breadcrumbs: ["Coach Session", "Upcoming Coach Session", "Schedule Coach Session"],
                session: "Session",
                session_name: "Coach Session",
                choose: "Choose Coach",
                choose_btn_name: "SELECT COACH",
                details_title: "Coach Details",
                schedule_btn_name: "SCHEDULE SESSION",
                schedule_confirmation_modal_title: "Coach Session Schedule Confirmation",
                type: "coach",
                api_main_route: "/coaching-requests",
                api_session_taker_route: "/coach",
            },
            cancel: {
                head: "Cancelled / Reject Sessions",
                by: "Session by",
                total_session: "Total Coach Sessions",
                session: "Coach Session",
                cancel_msg: "Here is your Cancelled Session. Schedule Session for test your skills",
                type: "coach",
                api_main_route: "/coaching-requests",
                rate_path: "coach_rating",
            },
            past: {
                head: "Past Sessions",
                by: "Session by",
                total_session: "Total Coach Sessions",
                session: "Coach Session",
                type: "coach",
                path: "/coach/past/details",
                api_main_route: "/coaching-requests",
                rate_path: "coach_rating",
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
                notes_route: "/coaching-note-operation"
            },
            start_session: {
                head: "Coach Session Details",
                summary: "Coach Summary",
                msg: "The session will be recorded for further assessment. Please ensure that the camera is on and the mike and speaker are working properly before you start the session.",
                start_btn_name: "START COACH SESSION",
                start_msg: "Great you seem to be ready for the Session now",
                type: "coach",
                path: "/coach/call",
                api_main_route: "/coaching-requests",
            },
            call: {
                name: "Coach Session",
                name2: "Coach",
                type: "coach",
                api_main_route: "/coaching-requests",
                notes_route: "/coaching-note-operation",
                instance_id: "instance_id"
            },
            feedback: {
                head: "Coach Session Details",
                summary: "Coach Summary",
                head_question: "How good was the Coach?",
                type: "coach",
                api_main_route: "/coaching-requests",
            }
        }
    ]

    useEffect(() => {
        if (location.pathname.includes("interview")) {
            setActive(0);
        } else if (location.pathname.includes("mentor")) {
            setActive(1);
        } else {
            setActive(2);
        }
    }, [location])

    return (
        <Routes>

            <Route
                path="/feedback/:id"
                element={<Feedback data={value?.[active]?.feedback} />}
            />
            <Route path="/start/:id" element={<Start data={value?.[active]?.start_session} />} />
            <Route path="/start-ai/:id" element={<StartAI data={value?.[active]?.start_session} />} />
            <Route path="/call-ai/:id" element={<StartAICall data={value?.[active]?.call} />} />
            <Route path="/call/:id" element={<StartCall data={value?.[active]?.call} />} />
            <Route element={<InterviewLayout data={value?.[active]?.nav} />}>

                <Route path="/overview" element={<Overview data={value?.[active]?.overview} />} />

                <Route
                    path="/past"
                    element={<Past data={value?.[active]?.past} />}
                />
                <Route
                    path="/past/details/:id"
                    element={<Details data={value?.[active]?.details} />}
                />

                <Route
                    path="/cancelled"
                    element={<Cancelled data={value?.[active]?.cancel} />}
                />
                <Route
                    path="/schedule"
                    element={<ScheduleInterview data={value?.[active]?.schedule} />}
                />
            </Route>


        </Routes>
    )
}

export default Sessions