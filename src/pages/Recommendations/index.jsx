import React from 'react'
import { Route, Routes } from 'react-router-dom'
import RecommendationsLayout from '../../components/RecommendationsLayout'
import OverView from './OverView'
import "./Recommendations.scss"
import RecommendationsForYou from './RecommendationsForYou'
import AskForRecommendations from './AskForRecommendations'
import RecommendationsGive from './RecommendationsGive'
import RecommendationsOn from './RecommendationsGive/RecommendationsOn'

const Recommendations = () => {
    return (
        <Routes>
            <Route element={<RecommendationsLayout />}>
                <Route path="/*" index element={<OverView />} />
                <Route path="/your" element={<RecommendationsForYou />} />
                <Route path="/give" element={<RecommendationsGive />} />
                <Route path="/give/:id" element={<RecommendationsOn />} />
                <Route path="/your/ask-recommendations" element={<AskForRecommendations />} />
            </Route>
        </Routes>
    )
}

export default Recommendations