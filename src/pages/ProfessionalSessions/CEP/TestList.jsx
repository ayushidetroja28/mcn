import React from 'react';
import { useSelector } from 'react-redux';
import { Col, Row } from 'reactstrap';
import { ButtonPrimary } from '../../../components/Buttons/Buttons';
import NoSurveys from '../../../components/NoSurveys/NoSurveys';
import { ButtonComponent } from '../../../components';

const TestList = ({ activeIndex, setActivePayload, setModal }) => {

    const { searchListData, loading } = useSelector((state) => state.search);

    const createPayload = (data) => {
        setActivePayload({
            "activityId": data?.id,
            "name": data?.name,
            "resourceStatus": "pending",
            "type": "tests"
        })
        setModal(true);
    }

    return (
        <div>
            <Row className="match-height">
                {(searchListData?.results || []).map((data, index) => {
                    return (
                        <Col sm="12" md="12" className="mt-2">
                            <div className="question-list-item-container">
                                <h1 className="header-3" id='header_name'>{data?.name}</h1>
                                <div className="question-list-item-question-type-container">
                                    <h1 className="date-1 question-list-item-question-type" id='description'>
                                        {data?.description}
                                    </h1>
                                    <div className="question-list-item-button-container">
                                        <ButtonComponent
                                            size="sm"
                                            btnWidth={"100%"}
                                            variant="primary"
                                            disabled={activeIndex === null}
                                            id='btn_take_test'
                                            name="ADD TEST"
                                            onClick={() => createPayload(data)}
                                        />
                                    </div>
                                </div>
                            </div>

                        </Col>
                    );
                })}
            </Row>

            {searchListData?.results?.length === 0 && (
                <div className="recommended-projects-no-data-container">
                    <NoSurveys text={`No Test found`} />
                </div>
            )}
        </div>
    )
}

export default TestList