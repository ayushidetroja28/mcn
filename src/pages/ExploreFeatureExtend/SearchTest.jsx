import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import nextArrow from "../../assets/images/survey/next-arrow.png";
import prevArrow from "../../assets/images/survey/previous-arrow.png";
import { Loader } from '../../components';
import ExtendTestCard from '../../components/ExtendTestCard/ExtendTestCard';
import NoSurveys from '../../components/NoSurveys/NoSurveys';
import { searchListAPI } from '../../services/slices/searchSlice';
import Accordion from "react-bootstrap/Accordion";

const SearchTest = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchListData, setSearchListData] = useState(null);
    const testRef = useRef();
    const { loading } = useSelector((state) => state.search)

    useEffect(() => {
        dispatch(searchListAPI({ type: 'tests', input: '', page: 1, count: 50 })).then((res) => setSearchListData(res?.data?.results))
    }, [])

    const handleTest = ({ id }) => {
        if (localStorage.getItem('token')) {
            navigate("/test/test_instructions/" + id);
        } else {
            localStorage.setItem("last_path", `/test/test_instructions/${id}`);
            // localStorage.setItem("user_type", "candidate");
            navigate("/signin");
        }
    }

    return (
        <div>
            {loading && <Loader />}
            <Accordion>
                <Accordion.Item eventKey={`0`} key={0}>
                    <div className="">
                        <Accordion.Header>
                            <div className="w-100 d-flex">
                                <h1 className="header-2">Tests</h1>
                            </div>
                        </Accordion.Header>
                        <Accordion.Body>
                            <div className="mx-3 d-flex justify-content-end gap-3">
                                <div className="dashboard-test-slider-image-container ">
                                    <img
                                        src={prevArrow}
                                        alt=""
                                        className="dashboard-test-slider-nav-image"
                                        onClick={() => (testRef.current.scrollLeft += -200)}
                                    />
                                </div>
                                <div className="dashboard-test-slider-image-container">
                                    <img
                                        src={nextArrow}
                                        alt=""
                                        className="dashboard-test-slider-nav-image"
                                        onClick={() => (testRef.current.scrollLeft += 200)}
                                    />
                                </div>
                            </div>
                            <div
                                className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
                                ref={testRef}
                            >
                                <div className="recommended-trainings-trainings-card-container dashboard-recommended-trainings-trainings-card-container">
                                    {(searchListData || [])?.map((data, index) => {
                                        return (
                                            <ExtendTestCard
                                                key={index}
                                                id={data.id}
                                                name={data.name}
                                                description={data.description}
                                                coins={data.tokens_required}
                                                handleClick={() => handleTest({ id: data.id })}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                            {searchListData?.length === 0 && (
                                <div className="recommended-projects-no-data-container">
                                    <NoSurveys text={`No Tests found`} />
                                </div>
                            )}
                        </Accordion.Body>
                    </div>

                </Accordion.Item>

            </Accordion>

        </div>
    )
}

export default SearchTest