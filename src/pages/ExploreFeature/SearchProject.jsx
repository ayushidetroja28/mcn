import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Loader } from '../../components';
import NoSurveys from '../../components/NoSurveys/NoSurveys';
import ProjectDetailItem from '../../components/ProjectDetailItem/ProjectDetailItem';
import CustomPagination from '../../components/Table/CustomTable';
import { setAssignmentDuration } from '../../services/slices/assignmentSlice';
import { removeSearchListData, searchListAPI } from '../../services/slices/searchSlice';
import moment from 'moment/moment';
import { setProjectDuration } from '../../services/slices/projectSlice';
import ProjectDetailItemSearch from '../../components/ProjectDetailItemSearch/ProjectDetailItemSearch';
import { firstCap } from '../../utils/utils';

const SearchProject = ({ assignment, search, setCurrentPage, currentPage, callSearchAPI }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [perPage, setPerPage] = useState(12);

    const { searchListMainData, loading } = useSelector((state) => state.search)


    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        callSearchAPI({ page: pageNumber, count: perPage })
    };

    const handleView = (id, duration) => {
        dispatch(setProjectDuration(durationFind(duration)))
        if (assignment) {
            navigate(`/my_assignments/view_assignment/${id}`);
        } else {
            navigate(`/my_projects/view_project/${id}`);
        }
    };

    function addDays(date, days) {
        var result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }

    const durationFind = (decimalTime) => {
        if (decimalTime) {
            let days = 0;
            let next = 1;
            let duration = decimalTime;
            let tomorrow;
            let today_hours = 19 - new Date().getHours();
            if (today_hours > 4) {
                let thisDay = moment().add(0, "days")._d.getDay();
                if (thisDay >= 1 && thisDay <= 5) {
                    duration = duration - 2;
                    days++;
                } else {
                    if (today_hours > 4) {
                        duration = duration - 4;
                        days++;
                    } else if (today_hours === 3) {
                        duration = duration - 3;
                        days++;
                    } else if (today_hours === 2) {
                        duration = duration - 2;
                        days++;
                    } else if (today_hours === 1) {
                        duration = duration - 1;
                        days++;
                    }
                }
            } else if (today_hours === 1) {
                duration = duration - 1;
                days++;
            }
            while (duration > 4) {
                tomorrow = moment().add(next, "days");
                let tomorrow_day = tomorrow._d.getDay();
                if (tomorrow_day >= 1 && tomorrow_day <= 5 && duration >= 2) {
                    duration = duration - 2;
                    days++;
                }
                if ((tomorrow_day === 0 || tomorrow_day === 6) && duration >= 4) {
                    duration = duration - 4;
                    days++;
                }
                next++;
            }
            return addDays(new Date(), days);
        }
    }

    return (
        <div>
            {loading && <Loader />}
            <div className="past-projects-list-container">
                {(searchListMainData?.results || []).map((project, index) => {
                    if (project.project_type === "Individual" || assignment) {
                        return (
                            <ProjectDetailItemSearch
                                key={index}
                                assignment={false}
                                title={firstCap(project.name)}
                                description={project?.project_description || project?.assignment_description}
                                skills={project.skills_and_level}
                                level={project.difficulty_level}
                                date={project.create_date}
                                type={project.project_type}
                                complete={project.status}
                                coins={project.tokens_required}
                                onClick={() => {
                                    handleView(project.id, project.duration);
                                    if (assignment) {
                                        dispatch(setAssignmentDuration(project.duration));
                                    }
                                }}
                            />
                        );
                    }
                })}
            </div>

            {searchListMainData?.results?.length === 0 && (
                <div className="recommended-projects-no-data-container">
                    <NoSurveys text={`No projects found`} />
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

export default SearchProject