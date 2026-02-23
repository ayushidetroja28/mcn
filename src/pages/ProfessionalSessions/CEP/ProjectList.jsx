import React from 'react';
import { useSelector } from 'react-redux';
import { Col, Row } from 'reactstrap';
import dateImage from "../../../assets/images/survey/date-and-time@3x.png";
import { ButtonPrimary } from '../../../components/Buttons/Buttons';
import NoSurveys from '../../../components/NoSurveys/NoSurveys';
import { getDate } from '../../../components/Survey/utilities/helpers';
import { ButtonComponent } from '../../../components';

const ProjectList = ({ assignment, activeIndex, setActivePayload, setModal }) => {

    const { searchListData, loading } = useSelector((state) => state.search);
    const createPayload = (payload) => {
        setActivePayload({
            "activityId": payload?.id,
            "name": payload?.name,
            "resourceStatus": "pending",
            "type": assignment ? 'assignments' : "projects"
        })
        setModal(true);
    }

    return (
        <div>
            <Row className="match-height">
                {(searchListData?.results || []).map((project, index) => {
                    if (project.project_type === "Individual" || assignment) {
                        return (
                            <Col sm="12" md="12" className="mt-2">
                                <div className="question-list-item-container">
                                    <h1 className="header-3" id='header_name'>{project?.name}</h1>
                                    {/* <h1 className="date-1 question-list-item-question-type" id='description'>
                                            {data?.description}
                                        </h1> */}
                                    <div className="question-list-item-question-type-container">
                                        <div className="d-flex">
                                            {(project?.create_date && <div id={`date`} className="project-detail-date-container">
                                                <img src={dateImage} height={16} alt="date" className="" />
                                                <h1 id={`h1_date`} className="text-2 project-detail-date-text">{`${project?.create_date ? getDate(
                                                    project?.create_date
                                                ) : "-"}`}</h1>
                                            </div>)}

                                        </div>

                                        <div className="question-list-item-button-container">
                                            <ButtonComponent
                                                disabled={activeIndex === null}
                                                id='btn_take_test'
                                                size="sm"
                                                btnWidth={"100%"}
                                                variant="primary"
                                                name={assignment ? 'ADD ASSIGNMENT' : 'ADD PROJECT'}
                                                onClick={() => { createPayload(project) }}
                                            />
                                        </div>
                                    </div>
                                </div>

                            </Col>
                        );
                    }
                })}
            </Row>

            {searchListData?.results?.length === 0 && (
                <div className="recommended-projects-no-data-container">
                    <NoSurveys text={`No ${assignment ? 'assignments' : 'projects'} found`} />
                </div>
            )}
        </div>
    )
}

export default ProjectList