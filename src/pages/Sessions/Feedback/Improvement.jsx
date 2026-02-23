import React, { useState } from 'react'
import { Button, Card, Col, Input, Row } from 'reactstrap'
import ImprovementModal from './ImprovementModal';

const Improvement = ({ improvementData, setImprovementData }) => {


    const [modal, setModal] = useState(false);
    const [data, setData] = useState("");
    const [currentIndex, setCurrentIndex] = useState(null);
    const [subIndex, setSubIndex] = useState(null);

    const openModal = (index) => {
        setCurrentIndex(null);
        setModal(true);
    }
    const openSubModal = (i) => {
        setCurrentIndex(i);
        setModal(true);
    }
    const clickOnDelete = (i) => {
        let a = [...improvementData];
        a.splice(i, 1);
        setImprovementData(a);
    }

    return (
        <div className='improvement-data'>
            {modal && <ImprovementModal modal={modal} setModal={setModal} data={data} improvementData={improvementData} setImprovementData={setImprovementData} currentIndex={currentIndex} subIndex={subIndex} />}
            <div className='d-flex justify-content-between w-100'>
                <h4 className='fw-bold'>Improvement Area</h4>
                <Button className='ms-5' size='sm' color='primary' onClick={() => openModal()}>Add Question</Button>
            </div>
            {/* <hr /> */}
            <Row>
                {improvementData?.map((item, index) => (
                    <Col sm="12" md="6">
                        <div className='interview-details-div'>
                            <div className='left-side mt-2 p-3'>
                                <div className='d-flex justify-content-between'>
                                    <Row>
                                        <Col md="12">
                                            <div className='label'>Question</div>
                                            <Input
                                                style={{ fontSize: "12px" }}
                                                type='textarea'
                                                control="input"
                                                disabled
                                                label={'Question'}
                                                value={item?.question}
                                            />
                                        </Col>
                                        <Col md="12" className='mt-2'>
                                            <div className='label'>Improvement</div>
                                            <Input
                                                style={{ fontSize: "12px" }}
                                                type='textarea'
                                                control="input"
                                                disabled
                                                label={'Improvement'}
                                                value={item?.improvement}
                                            />
                                        </Col>
                                    </Row>
                                    <div className="ms-2 my-auto">
                                        <div className="d-flex flex-column gap-2">
                                            <Button size='sm' color='primary' onClick={() => openSubModal(index)}>Edit </Button>
                                            <Button size='sm' color='primary' onClick={() => clickOnDelete(index)}>Delete</Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Col>

                ))}
            </Row>


        </div>
    )
}

export default Improvement