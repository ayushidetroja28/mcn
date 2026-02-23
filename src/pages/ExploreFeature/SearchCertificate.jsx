import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Col, Modal, ModalBody, Nav, NavItem, NavLink, Row } from 'reactstrap';
import { CERTIFICATION } from '../../assets';
import { ButtonPrimary } from '../../components/Buttons/Buttons';
import ExtendTrainingsCard from '../../components/ExtendTrainingsCard/ExtendTrainingsCard';
import { getCertificateAPI } from '../../services/slices/certificationSlice';
import { useSelector } from 'react-redux';

const SearchCertificate = ({ type }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [dataMain, setData] = useState([]);
    const [active, setActive] = useState("1");
    const { getCertificateData } = useSelector((state) => state.certification)
    const toggle = (tab) => {
        if (active !== tab) {
            setActive(tab);
        }
    };

    useEffect(() => {
        dispatch(getCertificateAPI());
    }, [])

    useEffect(() => {
        // setData(active === "1" ? [
        //     { title: "MCN certified AI & ML Practitioner Certification", tokens_required: "450", available: true, data: [{ key: 'Test', value: 1 }, { key: 'Training', value: 1 }, { key: 'Project', value: 0 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified Associate AI engineer", tokens_required: "550", available: true, data: [{ key: 'Test', value: 1 }, { key: 'Training', value: 0 }, { key: 'Project', value: 1 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified professional AI engineer", tokens_required: "650", available: true, data: [{ key: 'Test', value: 2 }, { key: 'Training', value: 0 }, { key: 'Project', value: 1 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified Expert AI engineer", tokens_required: "850", available: true, data: [{ key: 'Test', value: 4 }, { key: 'Training', value: 0 }, { key: 'Project', value: 2 }, { key: 'Interview', value: 1 }] },
        //     { title: "MCN certified Distinguish AI engineer", tokens_required: "1050", available: false }
        // ] : [
        //     { title: "MCN certified AI & ML Practitioner Certification", tokens_required: "450", available: true, data: [{ key: 'Test', value: 1 }, { key: 'Training', value: 1 }, { key: 'Project', value: 0 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified Associate ML engineer", tokens_required: "550", available: true, data: [{ key: 'Test', value: 1 }, { key: 'Training', value: 0 }, { key: 'Project', value: 1 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified professional ML engineer", tokens_required: "650", available: true, data: [{ key: 'Test', value: 2 }, { key: 'Training', value: 0 }, { key: 'Project', value: 1 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified Expert ML engineer", tokens_required: "850", available: true, data: [{ key: 'Test', value: 4 }, { key: 'Training', value: 0 }, { key: 'Project', value: 2 }, { key: 'Interview', value: 1 }] },
        //     { title: "MCN certified Distinguish ML engineer", tokens_required: "1050", available: false }
        // ])

        if (getCertificateData?.certifications) {
            setData(active === "1" ? getCertificateData?.certifications?.[`ai_certification`] : getCertificateData?.certifications?.[`ml_certification`])
        }
    }, [active, getCertificateData])

    const onClickCard = (item) => {
        navigate(`/explore/certification/${item?.id}`);
    }

    return (
        <div>
            <div className='d-flex justify-content-center align-items-center'>
                <Nav className="mb-0 cursor-pointer feedback-nav">
                    <NavItem>
                        <NavLink
                            active={active === "1"}
                            onClick={() => {
                                toggle("1");
                            }}
                            className={`py-3 ${active === "1" ? "text-primary feedback-nav-active" : "text-secondary"
                                }`}
                        >
                            <span className="ms-2">AI Certification</span>
                        </NavLink>
                    </NavItem>

                    <NavItem className="ms-3">
                        <NavLink
                            active={active === "2"}
                            onClick={() => {
                                toggle("2");
                            }}
                            className={`py-3 ${active === "2" ? "text-primary feedback-nav-active" : "text-secondary"
                                }`}
                        >
                            <span className="ms-2">ML Certification</span>
                        </NavLink>
                    </NavItem>
                </Nav>
            </div>
            <Row className="match-height mt-2">
                {(dataMain || []).map((item, index) => {
                    return (
                        <Col sm="12" md="6" lg="4" xl="3" className="mt-2">
                            <ExtendTrainingsCard
                                title={item?.name}
                                image={CERTIFICATION}
                                buttonText={'About Certification'}
                                // buttonText={item.available === false ? "Coming Soon.." : "About Certification"}
                                key={index}
                                coins={100 * (index + 1)}
                                onClick={() => { onClickCard(item) }}
                            />
                        </Col>
                    )
                })}
            </Row>


        </div>
    )
}

export default SearchCertificate