import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { removeSearchListData, searchListAPI } from '../../services/slices/searchSlice';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CustomPagination from '../../components/Table/CustomTable';
import NoSurveys from '../../components/NoSurveys/NoSurveys';
import { Loader } from '../../components';
import DetailsModal from '../Sessions/ScheduleInterview/Steps/Modal/DetailsModal';
import InterviewerCard from '../../components/InterviewerCard/InterviewerCard';
import { Col, Row } from 'reactstrap';

const ListInterviewer = ({ setValue, data, setModule, search, callSearchAPI }) => {

    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();
    const [perPage, setPerPage] = useState(12);
    const [currentPage, setCurrentPage] = useState(1);

    const { searchListMainData, loading } = useSelector((state) => state.search)

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        callSearchAPI({ page: pageNumber, count: perPage })
    };

    const [modalShow, setModalShow] = useState(false);
    const [selectedData, setSelectedData] = useState();
    const [selectedID, setSelectedID] = useState();

    const clickInterviewer = (e) => {
        let a = {};
        let b = [];
        if (e.skill?.length > 0) {
            e.skill?.map((item) => {
                b.push({ label: item?.name, value: `${item?.name}_${item?.id}` })
            })
        }
        a.interviewer_id = e.user_id;
        setSelectedID(e.user_id);
        a.time_slots = JSON.parse(e.time_slot);
        a.token = e.tokens_required;
        a.designation = e.designation;
        a.skill = b;
        setValue(a);
        setModule("add");
    };

    const clickToView = (e) => {
        setSelectedData(e);
        setModalShow(true);
    };

    return (
        <div>
            {loading && <Loader />}

            <div className="rec-row row mb-5">
                <Row className="match-height" >
                    {(searchListMainData?.results || [])?.map((radio, idx) => (
                        <Col sm="12" md="6" lg="4" xl="3" className="mt-2" key={idx}>
                            <InterviewerCard
                                name={radio?.first_name ? `${radio?.first_name + " " + radio?.last_name}` : ''}
                                title={radio?.designation}
                                rating={4.5}
                                companyName={radio?.current_company}
                                experience={(radio?.total_experience || 0) + " years"}
                                coins={radio?.tokens_required || 0}
                                btn_name={`${selectedID === radio.user_id ? 'SELECTED' : 'SELECT'}`}
                                btn2_name={"VIEW"}
                                onClick={() => clickInterviewer(radio)}
                                onClickBtn2={() => clickToView(radio)} />
                        </Col>
                    ))}
                </Row>

            </div>

            <DetailsModal
                selectedData={selectedData}
                show={modalShow}
                onHide={() => setModalShow(false)}
                data={data}
            />

            {searchListMainData?.results?.length === 0 && (
                <div className="recommended-projects-no-data-container">
                    <NoSurveys text={`No ${data.type === "interview" ? "interviewer" : data.type} found`} />
                </div>
            )}
            <div>
                <CustomPagination
                    totalCount={searchListMainData?.total || 0}
                    pageNumber={currentPage}
                    perPage={perPage}
                    handlePageChange={handlePageChange}
                />

            </div>
        </div>
    )
}

export default ListInterviewer