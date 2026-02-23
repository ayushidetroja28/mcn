import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, Col, Row } from 'reactstrap';
import AllActivity from './AllActivity';
import CEPVerticalPlan from './CEPVerticalPlan';
import AddActivityModal from '../../../components/Modal/AddActivityModal';
import { ButtonComponent } from '../../../components';
import { useDispatch } from 'react-redux';
import { updateCEPPlanByIDAPI } from '../../../services/slices/sessionSlice';
import { toast } from 'react-toastify';

const CepUpdateItem = () => {

    const { id } = useParams();
    const [activeIndex, setActiveIndex] = useState(null);
    const [activePayload, setActivePayload] = useState(null);
    const [modal, setModal] = useState(false);
    const [updatedActivity, setUpdatedActivity] = useState([]);
    const [btnDisable, setBtnDisable] = useState(true);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    console.log("---activePayload----", activePayload);

    const onClickADD = () => {
        if (activeIndex !== null && activePayload) {
            setBtnDisable(false);
            setModal(false);
            let a = [...updatedActivity];
            a.splice(activeIndex, 0, activePayload);
            setUpdatedActivity(a);
            setActivePayload(null);
            setActiveIndex(null);
        }
    }

    const updateCEPPlan = () => {
        dispatch(updateCEPPlanByIDAPI({ id, data: { cep_details: updatedActivity } })).then((res) => {
            console.log("-----res---", res);
            if (res?.data?.statusCode === 200) {
                toast.success(res?.data?.response);
                navigate('/pro/interview/cep');
            } else {
                toast.error(res?.data?.error || res?.data?.error_message || res?.data?.response || "Error from api!")

            }

        })
    }

    return (
        <div>
            {modal && <AddActivityModal modal={modal} setModal={setModal} onClickADD={onClickADD} />}
            <Row className='match-height'>
                <Col md="12" lg="6" className='mt-2'>
                    <Card className='h-100 w-100 p-2'>
                        <CEPVerticalPlan id={id} setActiveIndex={setActiveIndex} activeIndex={activeIndex} activePayload={activePayload} setUpdatedActivity={setUpdatedActivity} updatedActivity={updatedActivity} />
                    </Card>
                </Col>
                <Col md="12" lg="6" className='mt-2'>
                    <Card className='h-100 w-100 p-2'>
                        <AllActivity activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModal} />
                    </Card>
                </Col>
            </Row>

            <div className='d-flex justify-content-end align-items-end mt-2'>
                <ButtonComponent disabled={btnDisable} name='UPDATE CEP PLAN' onClick={() => updateCEPPlan()} />

            </div>
        </div>
    )
}

export default CepUpdateItem