import React from 'react'
import './WallActivityCard.scss'
import TrainingWallCard from './WallCards/TrainingWallCard'
import TestWallCard from './WallCards/TestWallCard'
import SignupWallCard from './WallCards/SignupWallCard'
import InterviewWallCard from './WallCards/InterviewWallCard'
import ProjectWallCard from './WallCards/ProjectWallCard'
import ConnectionWallCard from './WallCards/ConnectionWallCard'
import SurveyWallCard from './WallCards/SurveyWallCard'
import FeedbackWallCard from './WallCards/FeedbackWallCard'
import ProfileWallCard from './WallCards/ProfileWallCard'
import CEPWallCard from './WallCards/CEPWallCard'
const WallActivityCard = ({ item }) => {
    return (
        item?.module === "trainings" ? <TrainingWallCard item={item} /> :
            item?.module === "test" ? <TestWallCard item={item} /> :
                item?.module === "sign_up" ? <SignupWallCard item={item} /> :
                    (item?.module === "interview") ? <InterviewWallCard item={item} type='interview' /> :
                        (item?.module === "mentor") ? <InterviewWallCard item={item} type='mentor' /> :
                            (item?.module === "coach") ? <InterviewWallCard item={item} type='coach' /> :
                                (item?.module === "project") ? <ProjectWallCard item={item} /> :
                                    (item?.module === "connection") ? <ConnectionWallCard item={item} /> :
                                        (item?.module === "survey") ? <SurveyWallCard item={item} /> :
                                            (item?.module === "profile") ? <ProfileWallCard item={item} /> :
                                                (item?.module === "cep") ? <CEPWallCard item={item} /> :
                                                    (item?.module === "gamification") ? <ProfileWallCard item={item} /> :
                                                        (item?.module === "feedback" || item?.module === "recommendation") ? <FeedbackWallCard item={item} /> :
                                                            <></>
    )
}

export default WallActivityCard