import React, { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import FeedbackLayout from '../../components/FeedbackLayout'
import AskForFeedback from './AskForFeedback'
import FeedbackInfo from './FeedbackInfo'
import FeedbackOn from './FeedbackOn'
import FeedbackGive from './FeedbackGive'
import OverView from './OverView'
import FeedbackForYou from './FeedbackForYou'
import { useState } from 'react'
import { techSkill } from '../../utils/utils'
import axios from 'axios'
import { useSelector } from 'react-redux'
import _ from 'lodash';

const Feedback = () => {
    const location = useLocation();

    const [skillTree, setSkillTree] = useState(null);
    const [load, setLoad] = useState(false);

    const { candidateProfileData } = useSelector((state) => state.auth);

    useEffect(() => {
        if (location.pathname === '/feedback/your/ask-feedback') {
            techSkill(setSkillTree, setLoad, load, axios, candidateProfileData?.domain);
        }
    }, [location])

    const [filtered, setFiltered] = useState([]);

    useEffect(() => {
        if (skillTree) {
            let skills = JSON.parse(JSON.stringify(skillTree));
            let rev = skills.reverse();
            let data = _.uniqBy(rev, function (e) {
                return e.value;
            });
            setFiltered(data);
        }
    }, [skillTree]);

    return (
        <Routes>
            <Route element={<FeedbackLayout />}>
                <Route path="/*" index element={<OverView />} />
                <Route path="/your" element={<FeedbackForYou />} />
                <Route path="/your/:skill" element={<FeedbackInfo />} />
                <Route path="/give" element={<FeedbackGive />} />
                <Route path="/give/:id" element={<FeedbackOn />} />
                <Route path="/your/ask-feedback" element={<AskForFeedback skillTree={filtered} load={load} />} />
            </Route>
        </Routes>
    )
}

export default Feedback