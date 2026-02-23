import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ProfileLayout } from '../../components'
import PersonalInfo from './PersonalInfo'
import TechnicalSkills from './TechnicalSkills'
import SoftSkills from './SoftSkills/SoftSkills'
import Experience from './Experience/Experience'
import Awards from './Awards/Awards'
import Patents from './Patents'
import Education from './Education/Education'
import SocialLinks from './SocialLinks/SocialLinks'
import './index.scss'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { techSkill } from '../../utils/utils'
import { useSelector } from 'react-redux'

const ResumeView = (props) => {
    const location = useLocation();

    const [skillTree, setSkillTree] = useState({});
    const [load, setLoad] = useState(false);

    const { candidateProfileData } = useSelector((state) => state.auth);
    useEffect(() => {
        if (candidateProfileData?.domain) {
            techSkill(setSkillTree, setLoad, load, axios, candidateProfileData?.domain);
        }
    }, [candidateProfileData?.domain])


    return (
        <Routes>
            <Route element={<ProfileLayout resume={props.resume} />}>
                {/* Profile Information --> Peronal Info Routes */}
                <Route path="/profileview/personalInfo" element={<PersonalInfo setSkillTree={setSkillTree} setLoad={setLoad} load={load} />} />
                <Route path="/profileview/personalInfo/edit" element={<PersonalInfo resume setSkillTree={setSkillTree} setLoad={setLoad} load={load} />} />
                <Route path="/profileview/personalInfo/add" element={<PersonalInfo resume setSkillTree={setSkillTree} setLoad={setLoad} load={load} />} />

                {/* Profile Information --> Technical Skills Routes */}
                <Route
                    path="/profileview/technicalSkills"
                    element={<TechnicalSkills resume skillTree={skillTree} load={load} />}
                />
                <Route
                    path="/profileview/technicalSkills/edit"
                    element={<TechnicalSkills resume skillTree={skillTree} load={load} />}
                />

                {/* Profile Information --> Soft Skills Routes */}
                <Route path="/profileview/softSkills" resume element={<SoftSkills />} />
                <Route path="/softSkills/edit" resmue element={<SoftSkills />} />

                {/* Profile Information --> Experience Routes */}
                <Route path="/profileview/experience" element={<Experience resume skillTree={skillTree} load={load} />} />
                <Route path="/profileview/experience/add" element={<Experience resume skillTree={skillTree} load={load} />} />
                <Route path="/profileview/experience/ask" element={<Experience resume skillTree={skillTree} load={load} />} />
                <Route path="/profileview/experience/edit/:id" element={<Experience resume skillTree={skillTree} load={load} />} />
                <Route path="/profileview/experience/view/:id" element={<Experience resume skillTree={skillTree} load={load} />} />
                <Route path="/experience/add-record" element={<Experience resume skillTree={skillTree} load={load} />} />

                {/* Profile Information --> Awards Routes */}
                <Route path="/awards" element={<Awards />} />
                <Route path="/awards/add" element={<Awards />} />
                <Route path="/awards/edit/:id" element={<Awards />} />
                <Route path="/awards/view/:id" element={<Awards />} />
                <Route path="/awards/add-record" element={<Awards />} />

                {/* Profile Information --> Patents Routes */}
                <Route path="/patents" element={<Patents />} />
                <Route path="/patents/add" element={<Patents />} />
                <Route path="/patents/edit/:id" element={<Patents />} />
                <Route path="/patents/view/:id" element={<Patents />} />
                <Route path="/patents/add-record" element={<Patents />} />

                {/* Profile Information --> Education Routes */}
                <Route path="/education" element={<Education resume />} />
                <Route path="/education/add" element={<Education resume />} />
                <Route path="/education/edit" element={<Education resume />} />
                <Route path="/education/edit/:id" element={<Education resume />} />
                <Route path="/education/view/:id" element={<Education resume />} />
                <Route path="/education/success" element={<Education resume />} />
                <Route path="/education/add-record" element={<Education resume />} />

                {/* Profile Information --> Social Links Routes */}
                <Route path="/sociallinks" element={<SocialLinks />} />
                <Route path="/sociallinks/edit" element={<SocialLinks />} />
            </Route>
        </Routes>
    )
}

export default ResumeView