import React, { useEffect, useState } from 'react';
import * as Icon from "react-feather";
import Pagination from 'react-js-pagination';
import { useDispatch, useSelector } from 'react-redux';
import { Loader } from '../../../components';
import { searchListAPI } from '../../../services/slices/searchSlice';
import TestList from '../../ProfessionalSessions/CEP/TestList';
import ProjectList from '../../ProfessionalSessions/CEP/ProjectList';
import SessionList from '../../ProfessionalSessions/CEP/SessionList';
import { Col } from 'reactstrap';
import AIInterviewList from '../../ProfessionalSessions/CEP/AIInterviewList';

const AllJobActivity = ({ activeIndex, setActivePayload, setModal }) => {
    const dispatch = useDispatch();
    const [currentPage, setCurrentPage] = useState(1);
    const [active, setActive] = useState(0);
    const [filter, setFilter] = useState("tests");
    const [search, setSearch] = useState("");
    const { searchListData, loading } = useSelector((state) => state.search)

    const callSearchAPI = () => {
        setCurrentPage(1);
        dispatch(searchListAPI({ type: filter, input: search, page: 1, count: 12 }))
    }

    useEffect(() => {
        if (filter || search) {
            setCurrentPage(1);
            dispatch(searchListAPI({ type: filter, input: search, page: 1, count: 12 }))
        }
    }, [filter, search])

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        dispatch(searchListAPI({ type: filter, input: search, page: pageNumber, count: 12 }))
    };

    return (
        <div className=''>
            {loading && <Loader />}
            <h4 className='header-4 mb-0 pb-0 mt-2 ms-3'>ADD Activity</h4>
            <hr className='my-2' />

            <div className="d-flex btn-head overflow-auto upcoming-interview-btn-head mt-3">
                <div
                    onClick={() => { setActive(0); setFilter("tests"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 0 ? "active" : ""}`}
                >
                    <span>Test</span>
                </div>
                <div
                    onClick={() => { setActive(1); setFilter("projects"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 1 ? "active" : ""}`}
                >
                    <span>Project</span>
                </div>
                <div
                    onClick={() => { setActive(2); setFilter("assignments"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 2 ? "active" : ""}`}
                >
                    <span>Assignment</span>
                </div>
                <div
                    onClick={() => { setActive(3); setFilter("interviewer"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 3 ? "active" : ""}`}
                >
                    <span className='text-nowrap'>AI Interview</span>
                </div>
                <div
                    onClick={() => { setActive(4); setFilter("interviewer"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 4 ? "active" : ""}`}
                >
                    <span className='text-nowrap'>Human Interview</span>
                </div>
            </div>
            {active !== 3 && <>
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
                        // onKeyDown={(e) => {
                        //     e.key === "Enter" && callSearchAPI()
                        // }}
                        />

                    </div>
                </div>
            </>}
            <hr className='m-0' />
            <div className='overflow-y-auto' style={{ height: `${window.innerHeight}px` }}>
                {/* <div className='overflow-y-auto' > */}
                {active === 0 ? <TestList activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModal} job /> : active === 1 ? <ProjectList activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModal} /> : active === 2 ? <ProjectList assignment activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModal} job /> : active === 3 ? <AIInterviewList activeIndex={activeIndex} setActivePayload={setActivePayload} setModal={setModal} /> : active === 4 ? <SessionList activeIndex={activeIndex} setActivePayload={setActivePayload} type='interviewer' setModal={setModal} /> : <></>}
            </div>

            <div className='d-flex justify-content-between'>
                <div></div>
                <Col className="pagination pagination-rounded justify-content-end">
                    <Pagination
                        hideFirstLastPages={true}
                        activePage={currentPage}
                        totalItemsCount={searchListData?.total || 0}
                        itemsCountPerPage={12}
                        pageRangeDisplayed={5}
                        itemClass="page-item"
                        hideDisabled
                        linkClass="page-link"
                        onChange={handlePageChange}
                    />
                </Col>
            </div>
        </div>
    )
}

export default AllJobActivity