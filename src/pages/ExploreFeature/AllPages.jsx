import React from 'react'
import { useNavigate } from 'react-router-dom'
import SearchProject from './SearchProject';
import SearchInterviewer from './SearchInterviewer';
import SearchTraining from './SearchTraining';
import SearchTest from './SearchTest';
import SearchVideos from './SearchVideos';

const AllPages = ({ search, setCurrentPage, currentPage, setSearch, active, callSearchAPI }) => {
    const navigate = useNavigate();
    const tenant_id = localStorage.getItem("tenant_id");
    return (
        <div>
            <div className="d-flex btn-head overflow-auto upcoming-interview-btn-head mt-3">
                <div
                    onClick={() => { navigate("/explore/trainings"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 0 ? "active" : ""}`}
                >
                    <span>Training</span>
                </div>
                <div
                    onClick={() => { navigate("/explore/tests"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 1 ? "active" : ""}`}
                >
                    <span>Test</span>
                </div>
                <div
                    onClick={() => { navigate("/explore/projects"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 2 ? "active" : ""}`}
                >
                    <span>Project</span>
                </div>
                <div
                    onClick={() => { navigate("/explore/assignments"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 3 ? "active" : ""}`}
                >
                    <span>Assignment</span>
                </div>
                {tenant_id !== 'COMMAHBS' && <>
                    <div
                        onClick={() => { navigate("/explore/interviewer"); setSearch("") }}
                        className={`cursor-pointer overview-tabs ${active === 4 ? "active" : ""}`}
                    >
                        <span>Interviewer</span>
                    </div>
                    <div
                        onClick={() => { navigate("/explore/mentor"); setSearch("") }}
                        className={`cursor-pointer overview-tabs ${active === 5 ? "active" : ""}`}
                    >
                        <span>Mentor</span>
                    </div>
                    <div
                        onClick={() => { navigate("/explore/coach"); setSearch("") }}
                        className={`cursor-pointer overview-tabs ${active === 6 ? "active" : ""}`}
                    >
                        <span>Coach</span>
                    </div>
                </>}
                <div
                    onClick={() => { navigate("/explore/videos"); setSearch("") }}
                    className={`cursor-pointer overview-tabs ${active === 7 ? "active" : ""}`}
                >
                    <span>Videos</span>
                </div>
                <div
                    onClick={() => { navigate("/explore/short_course"); setSearch("") }}
                    className={`cursor-pointer overview-tabs text-nowrap ${active === 8 ? "active" : ""}`}
                >
                    <span>Short Course</span>
                </div>

            </div>
            <hr className='m-0' />

            {active === 0 && <SearchTraining search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} />}
            {active === 1 && <SearchTest search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} />}
            {active === 2 && <SearchProject assignment={false} search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} />}
            {active === 3 && <SearchProject assignment={true} search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} />}
            {active === 4 && <SearchInterviewer type="interview" search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} />}
            {active === 5 && <SearchInterviewer type="mentor" search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} />}
            {active === 6 && <SearchInterviewer type="coach" search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} />}
            {active === 7 && <SearchVideos search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} />}
            {active === 8 && <SearchTraining search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} callSearchAPI={callSearchAPI} />}
        </div>
    )
}

export default AllPages