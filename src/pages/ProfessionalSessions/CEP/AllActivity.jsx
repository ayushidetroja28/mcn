import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { searchListAPI } from '../../../services/slices/searchSlice';
import * as Icon from "react-feather";
import CustomPagination from '../../../components/Table/CustomTable';
import Pagination from 'react-js-pagination';
import { Col } from 'reactstrap';
import TrainingList from './TrainingList';
import TestList from './TestList';
import ProjectList from './ProjectList';
import SessionList from './SessionList';
import AddActivityModal from '../../../components/Modal/AddActivityModal';
import { Loader } from '../../../components';

const AllActivity = ({ activeIndex, setActivePayload, setModal }) => {
    const dispatch = useDispatch();
    const [perPage, setPerPage] = useState(12);
    const [currentPage, setCurrentPage] = useState(1);
    const [active, setActive] = useState(0);
    const [filter, setFilter] = useState("trainings");
    const [search, setSearch] = useState("");
    const { searchListData, loading } = useSelector((state) => state.search)

    const callSearchAPI = () => {
        setCurrentPage(1);
        dispatch(searchListAPI({ type: filter, input: search, page: 1, count: perPage }))
    }

    useEffect(() => {
        if (filter) {
            setCurrentPage(1);
            dispatch(searchListAPI({ type: filter, input: search, page: 1, count: perPage }))
        }
    }, [filter])

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        dispatch(searchListAPI({ type: filter, input: search, page: pageNumber, count: perPage }))
    };

    return (
        <div>
            {loading && <Loader />}
            <h4 className='header-4 mb-0 pb-0 mt-2 ms-3'>ADD Activity</h4>
            <hr className='my-2' />

            <div className="d-flex btn-head overflow-auto upcoming-interview-btn-head mt-3">
                <div
                    onClick={() => { setActive(0); setFilter("trainings") }}
                    className={`cursor-pointer overview-tabs ${active === 0 ? "active" : ""}`}
                >
                    <span>Training</span>
                </div>
                <div
                    onClick={() => { setActive(1); setFilter("tests") }}
                    className={`cursor-pointer overview-tabs ${active === 1 ? "active" : ""}`}
                >
                    <span>Test</span>
                </div>
                <div
                    onClick={() => { setActive(2); setFilter("projects") }}
                    className={`cursor-pointer overview-tabs ${active === 2 ? "active" : ""}`}
                >
                    <span>Project</span>
                </div>
                <div
                    onClick={() => { setActive(3); setFilter("assignments") }}
                    className={`cursor-pointer overview-tabs ${active === 3 ? "active" : ""}`}
                >
                    <span>Assignment</span>
                </div>
                <div
                    onClick={() => { setActive(4); setFilter("interviewer") }}
                    className={`cursor-pointer overview-tabs ${active === 4 ? "active" : ""}`}
                >
                    <span>Interviewer</span>
                </div>
                <div
                    onClick={() => { setActive(5); setFilter("mentor") }}
                    className={`cursor-pointer overview-tabs ${active === 5 ? "active" : ""}`}
                >
                    <span>Mentor</span>
                </div>
                <div
                    onClick={() => { setActive(6); setFilter("coach") }}
                    className={`cursor-pointer overview-tabs ${active === 6 ? "active" : ""}`}
                >
                    <span>Coach</span>
                </div>

            </div>
            <hr className='m-0' />
            <div className="search-box ms-3 my-3">
                <div className="table-search d-flex bg-white border border-1 ">
                    <Icon.Search className="ficon my-auto" size={16} />
                    <input
                        placeholder={`Search for ${filter}`}
                        className="form-control"
                        onChange={(e) => {
                            setSearch(e.target.value)
                        }}
                        value={search}
                        onKeyDown={(e) => {
                            e.key === "Enter" && callSearchAPI()
                        }}
                    />

                </div>
            </div>
            <hr className='m-0' />
            <div className='overflow-y-auto' style={{ height: `${window.innerHeight - 390}px` }}>
                {active === 0 ? <TrainingList activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModal} /> : active === 1 ? <TestList activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModal} /> : active === 2 ? <ProjectList activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModal} /> : active === 3 ? <ProjectList assignment activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModal} /> : active === 4 ? <SessionList activeIndex={activeIndex} setActivePayload={setActivePayload} type='interviewer' setModal={setModal} /> : active === 5 ? <SessionList activeIndex={activeIndex} setActivePayload={setActivePayload} type='mentor' setModal={setModal} /> : active === 6 ? <SessionList activeIndex={activeIndex} setActivePayload={setActivePayload} type='coach' setModal={setModal} /> : <></>}
            </div>

            <div className='d-flex justify-content-between'>
                <div></div>
                <Col className="pagination pagination-rounded justify-content-end">
                    <Pagination
                        hideFirstLastPages={true}
                        activePage={currentPage}
                        totalItemsCount={searchListData?.total || 0}
                        itemsCountPerPage={perPage}
                        pageRangeDisplayed={5}
                        itemClass="page-item"
                        hideDisabled
                        linkClass="page-link"
                        onChange={handlePageChange}
                    />
                </Col>
            </div>
            {/* <div>
                <CustomPagination
                    totalCount={searchListData?.pagination?.total_records || 0}
                    pageNumber={currentPage}
                    perPage={perPage}
                    handlePageChange={handlePageChange}
                />
            </div> */}
        </div>
    )
}

export default AllActivity