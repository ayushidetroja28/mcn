import { useSelector } from 'react-redux';
import { Button, Col, Row } from 'reactstrap';
import TechSkillBox from '../../Jobs/CreateUpdateJob/TechSkillBox';
import { useEffect, useState } from 'react';

const AIInterviewList = ({ activeIndex, setActivePayload, setModal }) => {

    const [techSkills, setTechSkills] = useState([]);
    const { getAllSkillData } = useSelector((state) => state?.profile);
    const [selectedTechSkills, setSelectedTechSkills] = useState([]);
    const createPayload = (data) => {
        setActivePayload({
            "activityId": 411,
            "name": "AI Interview",
            "resourceStatus": "pending",
            "type": "interviews",
            "interview_type": "ai_interview",
            "skill": selectedTechSkills
        })
        setModal(true);
    }


    useEffect(() => {
        if (getAllSkillData?.length > 0) {
            let a = [];
            getAllSkillData?.map((item) => {
                a.push({ id: Number(item?.id), name: item?.name, level: 1 })
            })
            setTechSkills(a);
        }
    }, [getAllSkillData])

    return (
        <div className='w-100'>
            <Row>

                <Col sm='12' md='6' className='w-100'>
                    <TechSkillBox availableSkills={techSkills} setSelectedTechSkills={setSelectedTechSkills} selectedTechSkills={selectedTechSkills} />
                </Col>
            </Row>
            <div className='mt-3'>
                <Button color='primary' disabled={activeIndex === null || selectedTechSkills?.length === 0} onClick={() => createPayload()}>ADD AI Interview</Button>
            </div>
        </div>
    )
}

export default AIInterviewList