import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import TechSkillBox from './TechSkillBox';
import SoftSkillBox from './SoftSkillBox';
import { Col, Row } from 'reactstrap';

const ADDJobSkills = (props) => {

    const { values, handleChange, formik, setFieldValue } = props;

    const { softSkillData } = useSelector((state) => state?.auth);
    const [loader, setLoader] = useState(false);
    const [skills, setSkills] = useState([]);
    const [techSkills, setTechSkills] = useState([]);
    const { getAllSkillData } = useSelector((state) => state?.profile);
    const [selectedSoftSkills, setSelectedSoftSkills] = useState(values?.softskills || []);
    const [selectedTechSkills, setSelectedTechSkills] = useState(values?.skill || []);


    useEffect(() => {
        if (softSkillData?.length > 0) {
            let a = [];
            softSkillData?.map((item) => {
                a.push({ id: Number(item?.id), name: item?.name })
            })
            setSkills(a);
        }
    }, [softSkillData])

    useEffect(() => {
        if (getAllSkillData?.length > 0) {
            let a = [];
            getAllSkillData?.map((item) => {
                a.push({ id: Number(item?.id), name: item?.name, level: 1 })
            })
            setTechSkills(a);
        }
    }, [getAllSkillData])

    useEffect(() => {
        if (values?.skill?.length > 0) {
            setSelectedTechSkills(values?.skill);
        }
    }, [values?.skill])

    useEffect(() => {
        if (values?.softskills?.length > 0) {
            setSelectedSoftSkills(values?.softskills);
        }
    }, [values?.softskills])

    // useEffect(() => {
    //     if (selectedSoftSkills) {
    //         setFieldValue("softskills", selectedSoftSkills)
    //     }
    // }, [selectedSoftSkills])

    // useEffect(() => {
    //     if (selectedTechSkills) {
    //         setFieldValue("skill", selectedTechSkills)
    //     }
    // }, [selectedTechSkills])


    return (
        <Row className='match-height'>
            <Col sm='12' md='6'>
                <TechSkillBox availableSkills={techSkills} setSelectedTechSkills={setSelectedTechSkills} selectedTechSkills={selectedTechSkills} setFieldValue={setFieldValue} />
            </Col>
            <Col sm='12' md='6'>
                <SoftSkillBox availableSkills={skills} setSelectedSoftSkills={setSelectedSoftSkills} selectedSoftSkills={selectedSoftSkills} setFieldValue={setFieldValue} />
            </Col>

        </Row>
    )
}

export default ADDJobSkills