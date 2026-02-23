import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Col, Row } from 'reactstrap';
import { Loader } from '../../components';
import NoSurveys from '../../components/NoSurveys/NoSurveys';
import CustomPagination from '../../components/Table/CustomTable';
import TestListItem from '../../components/TestListItem/TestListItem';
import { removeSearchListData, searchListAPI } from '../../services/slices/searchSlice';
import { count } from 'rsuite/esm/internals/utils/ReactChildren';

const SearchTest = ({ search, setCurrentPage, currentPage, callSearchAPI }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [perPage, setPerPage] = useState(12);

    const { searchListMainData, loading } = useSelector((state) => state.search)

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        callSearchAPI({ page: pageNumber, count: perPage })
    };

    return (
        <div>
            {loading && <Loader />}
            <Row className="match-height">
                {(searchListMainData?.results || []).map((data, index) => {
                    return (
                        <Col sm="12" md="6" className="mt-2">
                            <TestListItem
                                key={index}
                                id={data.id}
                                name={data.name}
                                description={data?.description}
                                skills={data?.skill}
                                level={data?.level}
                                coins={data?.tokens_required}
                            />
                        </Col>
                    );
                })}
            </Row>

            {searchListMainData?.results?.length === 0 && (
                <div className="recommended-projects-no-data-container">
                    <NoSurveys text={`No Test found`} />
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

export default SearchTest