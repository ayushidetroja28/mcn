import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import TechnicalSkills from './steps/TechnicalSkills';
// import { postTest, putTest } from '../../redux/testCreation/slice';
import { useNavigate } from 'react-router';
import ChooseTraining from './steps/ChooseTraining/ChooseTraining';
import TrainingList from './steps/TrainingList/TrainingList';
import { techSkill } from '../../../utils/utils';
import axios from 'axios';
import { useSelector } from 'react-redux';
import _ from 'lodash';

const Training = () => {
    const [step, setStep] = useState(0);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [preference, setPreference] = useState("");
    const [skill, setSkill] = useState([]);


    const [skillTree, setSkillTree] = useState(null);
    const [load, setLoad] = useState(false);

    const { candidateProfileData } = useSelector((state) => state.auth);


    useEffect(() => {
        techSkill(setSkillTree, setLoad, load, axios, candidateProfileData?.domain);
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

    const renderStepContent = (step) => {
        switch (step) {
            case 0:
                return <ChooseTraining setPreference={setPreference} preference={preference} setStep={setStep} />;
            case 1:
                return <TechnicalSkills skill={skill} setSkill={setSkill} setStep={setStep} skillTree={filtered} load={load} />;
            case 2:
                return <TrainingList setStep={setStep} skill={skill} />;
        }
    };

    return (
        <>
            {/* {loading && <Loader />} */}
            <div className='pt-2' style={{ marginBottom: "5rem" }}>
                {renderStepContent(step)}
            </div>
        </>
    )
}

export default Training