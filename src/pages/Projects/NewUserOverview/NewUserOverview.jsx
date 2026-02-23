import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getPastAssignments } from '../../../services/slices/assignmentSlice';
import { getPastProjects } from '../../../services/slices/projectSlice';
import { useSelector } from 'react-redux';
import OverView from '../Overview/Overview';
import { Loader } from '../../../components';
import TestCommon from '../../../components/TestCommon/TestCommon';

const NewUserOverview = (props) => {
    const dispatch = useDispatch();
    const [overview, setOverview] = useState(false);

    useEffect(() => {
        if (props.assignment) {
            dispatch(getPastAssignments()).then((res) => res?.data?.response?.length > 0 && setOverview(true))
        } else {
            dispatch(getPastProjects()).then((res) => res?.data?.response?.length > 0 && setOverview(true))
        }
    }, [])

    const { assignment_loading, loading } = useSelector((state) => state.assignment);

    return (
        <>
            {(assignment_loading, loading) ? <Loader /> : overview === true ? <OverView assignment={props.assignment} /> : props.assignment ? <>
                <div className="new-user-container">
                    <h1 className="header-1 first-time-user-header">Overview</h1>
                    <TestCommon
                    header="How Assignments help you enhance your skills"
                        subtext="Completing assignments plays a critical role in the learning process, offering numerous benefits that contribute to a professional's overall learning and development."
                        list={[
                            "Reinforcement of Learning: Assignments help reinforce what has been learnt in training, allowing you to practice and understand the material more deeply. This repeated exposure to content solidifies knowledge and aids in long-term retention.",
                            "Development of Research Skills: Many assignments require research, which helps professionals develop critical research skills. They learn how to locate information, evaluate sources, and synthesize data from various resources, which are valuable skills in both academic and professional settings.",
                            "Feedback and Improvement: Assignments provide an opportunity for feedback. This feedback is crucial for identifying areas of strength and weakness, allowing professionals to focus on areas that need improvement. ",
                        ]}
                    />
                </div>
            </> : <>
                <div className="new-user-container">
                    <h1 className="header-1 first-time-user-header">Overview</h1>
                    <TestCommon
                        header="Benefits of projects"
                        subtext="Working on software projects offers a wealth of benefits that significantly contribute to personal and professional development."
                        list={[
                            "Real-World Experience: Live projects provide hands-on experience with real-world scenarios, equipping you with practical skills and insights that theoretical learning or simulated projects cannot match.",
                            "Problem-Solving Skills: They present unique challenges and problems to solve, enhancing your critical thinking and problem-solving abilities. You learn to navigate unforeseen issues and develop innovative solutions.",
                            "Technical Proficiency: Live projects allow you to apply your theoretical knowledge in a practical setting, helping you gain proficiency in programming languages, tools, and technologies that are crucial for your career growth. ",
                        ]}
                    />
                </div>
            </>
            }
        </>
    )
}

export default NewUserOverview