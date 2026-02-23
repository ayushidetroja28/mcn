import React, { useState } from 'react'
import { Button, Col, Input, Row } from 'reactstrap'
import SwotDataModal from './SwotDataModal';

const Swot = ({ swotData, setSwotData }) => {


    const [modal, setModal] = useState(false);
    const [data, setData] = useState("");
    const [currentIndex, setCurrentIndex] = useState(null);
    const [subIndex, setSubIndex] = useState(null);

    const openModal = (index, name) => {
        setCurrentIndex(index);
        setSubIndex(null);
        setData(name);
        setModal(true);
    }
    const openSubModal = (i, i2, name) => {
        setCurrentIndex(i);
        setSubIndex(i2);
        setData(name);
        setModal(true);
    }
    const clickOnDelete = (i, i2) => {
        let a = [...swotData];
        a[i].data.splice(i2, 1);
        setSwotData(a);
    }

    return (
        <div>
            {modal && <SwotDataModal modal={modal} setModal={setModal} data={data} swotData={swotData} setSwotData={setSwotData} currentIndex={currentIndex} subIndex={subIndex} />}
            <h4 className='fw-bold'>Swot</h4>
            {/* <hr /> */}
            <Row>
                {swotData?.map((item, index) => (
                    <>
                        <Col lg='6' md='12'>
                            <hr />
                            <div className='d-flex justify-content-between mb-1'>
                                <h6 className='fw-semibold my-auto'>{item?.name}</h6>
                                <Button size='sm' color='primary' onClick={() => openModal(index, item?.name)}>Add {item?.name || ""}</Button>
                            </div>
                            {item?.data?.map((subItem, subIndex) => (
                                <>
                                    <div className='d-flex justify-content-between mt-1'>
                                        <div>
                                            <Input
                                                disabled
                                                control="input"
                                                type="text"
                                                value={subItem}
                                            />
                                        </div>
                                        <div className="ms-2 my-auto">
                                            <div className="d-flex gap-2">
                                                <Button size='sm' color='primary' onClick={() => openSubModal(index, subIndex, item?.name)}>Edit </Button>
                                                <Button size='sm' color='primary' onClick={() => clickOnDelete(index, subIndex)}>Delete</Button>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ))}
                        </Col>
                    </>

                ))}
            </Row>


        </div>
    )
}

export default Swot