import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ProfileLayout } from '../../components'
import { techSkill } from '../../utils/utils'
import Awards from './Awards/Awards'
import Education from './Education/Education'
import Experience from './Experience/Experience'
import Patents from './Patents'
import PersonalInfo from './PersonalInfo'
import SocialLinks from './SocialLinks/SocialLinks'
import SoftSkills from './SoftSkills/SoftSkills'
import TechnicalSkills from './TechnicalSkills'
import './index.scss'
import { useDispatch } from 'react-redux'
import { getUserPaymentAPI, postPersonalInfoAPI } from '../../services/slices/profileSlice'
import { getCandidateProfileAPI, getCandidateRankCardAPI } from '../../services/slices/authSlice'
import AfterFillPersonalInfo from './PersonalInfo/PersonalInfoAdd/AfterFillPersonalInfo'
import AfterFillProfile from './PersonalInfo/PersonalInfoAdd/AfterFillProfile'
import Payment from './Payment'

const ProfileView = (props) => {
    const location = useLocation();

    const [skillTree, setSkillTree] = useState(null);
    const [load, setLoad] = useState(false);
    const { candidateProfileData } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    useEffect(() => {
        if (candidateProfileData?.domain) {
            // techSkill(setSkillTree, setLoad, load, axios, candidateProfileData?.domain);
        }
    }, [candidateProfileData?.domain])

    const updateProfileONEachStep = (payload) => {
        dispatch(postPersonalInfoAPI(payload)).then((res) => {
            dispatch(getCandidateRankCardAPI());
            dispatch(getCandidateProfileAPI({ "candidate_ids": [Number(localStorage.getItem("user_id"))] }));
        });
    }

    return (
        <Routes>
            <Route element={<ProfileLayout resume={props.resume} />}>
                {/* Profile Information --> Peronal Info Routes */}
                <Route path="/payment/:id/:subId" index element={<Payment />} />
                <Route path="/personalInfo" index element={<PersonalInfo />} />
                <Route path="/personalInfo/after" element={<AfterFillPersonalInfo />} />
                <Route path="/personalInfo/all" element={<AfterFillProfile text={"profile"} />} />
                <Route path="/personalInfo/profile" element={<AfterFillProfile text={"personal information"} />} />
                <Route path="/personalInfo/edit" element={<PersonalInfo />} />
                <Route path="/personalInfo/add" element={<PersonalInfo />} />

                {/* Profile Information --> Technical Skills Routes */}
                <Route
                    path="/technicalSkills"
                    element={<TechnicalSkills skillTree={skillTree} load={load} />}
                />
                <Route
                    path="/technicalSkills/edit"
                    element={<TechnicalSkills skillTree={skillTree} load={load} />}
                />

                {/* Profile Information --> Soft Skills Routes */}
                <Route path="/softSkills" element={<SoftSkills />} />
                <Route path="/softSkills/add" element={<SoftSkills />} />
                <Route path="/softSkills/edit" element={<SoftSkills />} />

                {/* Profile Information --> Experience Routes */}
                <Route path="/experience" element={<Experience skillTree={skillTree} load={load} updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/experience/add" element={<Experience skillTree={skillTree} load={load} updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/experience/ask" element={<Experience skillTree={skillTree} load={load} updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/experience/edit/:id" element={<Experience skillTree={skillTree} load={load} updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/experience/view/:id" element={<Experience skillTree={skillTree} load={load} updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/experience/add-record" element={<Experience skillTree={skillTree} load={load} updateProfileONEachStep={updateProfileONEachStep} />} />

                {/* Profile Information --> Awards Routes */}
                <Route path="/awards" element={<Awards updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/awards/add" element={<Awards updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/awards/edit/:id" element={<Awards updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/awards/view/:id" element={<Awards updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/awards/add-record" element={<Awards updateProfileONEachStep={updateProfileONEachStep} />} />

                {/* Profile Information --> Patents Routes */}
                <Route path="/patents" element={<Patents updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/patents/add" element={<Patents updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/patents/edit/:id" element={<Patents updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/patents/view/:id" element={<Patents updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/patents/add-record" element={<Patents updateProfileONEachStep={updateProfileONEachStep} />} />

                {/* Profile Information --> Education Routes */}
                <Route path="/education" element={<Education updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/education/add" element={<Education updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/education/edit" element={<Education updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/education/edit/:id" element={<Education updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/education/view/:id" element={<Education updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/education/success" element={<Education updateProfileONEachStep={updateProfileONEachStep} />} />
                <Route path="/education/add-record" element={<Education updateProfileONEachStep={updateProfileONEachStep} />} />

                {/* Profile Information --> Social Links Routes */}
                <Route path="/sociallinks" element={<SocialLinks />} />
                <Route path="/sociallinks/add" element={<SocialLinks />} />
                <Route path="/sociallinks/edit" element={<SocialLinks />} />
            </Route>
        </Routes>
    )
}

export default ProfileView