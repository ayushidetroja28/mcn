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
import GameificationWallCard from './WallCards/GameificationWallCard'
import SessionWallCard from './WallCards/SessionWallCard'
const WallActivityCard = ({ item }) => {
    return (
        item?.module === "trainings" ? <TrainingWallCard item={item} /> :
            item?.module === "tests" ? <TestWallCard item={item} /> :
                item?.module === "profile" && item?.activity_type === "sign_up" ? <SignupWallCard item={item} /> :
                    (item?.module === "interviews") ? <InterviewWallCard item={item} type='interview' /> :
                        (item?.module === "mentor") ? <SessionWallCard item={item} type='mentor' /> :
                            (item?.module === "coach") ? <SessionWallCard item={item} type='coach' /> :
                                (item?.module === "projects" || item?.module === 'assignments') ? <ProjectWallCard item={item} /> :
                                    (item?.module === "connections") ? <ConnectionWallCard item={item} /> :
                                        (item?.module === "surveys") ? <SurveyWallCard item={item} /> :
                                            (item?.module === "profile"  && item?.activity_type !== "sign_up") ? <ProfileWallCard item={item} /> :
                                                (item?.module === "cep") ? <CEPWallCard item={item} /> :
                                                    (item?.module === "gamification") ? <GameificationWallCard item={item} /> :
                                                        (item?.module === "feedbacks" || item?.module === "recommendations") ? <FeedbackWallCard item={item} /> :
                                                            <></>
    )
}

export default WallActivityCard