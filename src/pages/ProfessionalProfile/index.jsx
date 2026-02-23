import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ProfessionalLayout } from '../../components'
import { techSkill } from '../../utils/utils'
import Experience from './Experience/Experience'
import PersonalInfo from './PersonalInfo'
import SoftSkills from './SoftSkills/SoftSkills'
import TechnicalSkills from './TechnicalSkills'
import TimeSlots from './TimeSlots'
import './index.scss'
import RequiredToken from './RequiredToken'
import _ from 'lodash';

const ProfessionalProfile = () => {
    const location = useLocation();
    const [skillTree, setSkillTree] = useState(null);
    const [load, setLoad] = useState(false);
    const [active, setActive] = useState();

    useEffect(() => {
        techSkill(setSkillTree, setLoad, load, axios);
    }, [])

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
            <Route element={<ProfessionalLayout />}>
                <Route path="/personalInfo" index element={<PersonalInfo />} />
                <Route path="/personalInfo/edit" element={<PersonalInfo />} />
                <Route path="/personalInfo/add" element={<PersonalInfo />} />

                <Route
                    path="/technicalSkills"
                    element={<TechnicalSkills skillTree={filtered} load={load} />}
                />
                <Route
                    path="/technicalSkills/edit"
                    element={<TechnicalSkills skillTree={filtered} load={load} />}
                />

                <Route path="/softSkills" element={<SoftSkills />} />
                <Route path="/softSkills/edit" element={<SoftSkills />} />

                <Route path="/experience" element={<Experience />} />
                <Route path="/experience/add" element={<Experience />} />
                <Route path="/experience/edit/:id" element={<Experience />} />
                <Route path="/experience/view/:id" element={<Experience />} />
                <Route path="/experience/add-record" element={<Experience />} />

                <Route path="/token" element={<RequiredToken />} />
                <Route path="/token/edit" element={<RequiredToken />} />
                <Route path="/timeSlot" element={<TimeSlots />} />
                <Route path="/timeSlot/edit" element={<TimeSlots />} />
            </Route>
        </Routes>
    )
}

export default ProfessionalProfile