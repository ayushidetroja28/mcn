import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import training1 from "../../assets/images/photoshop.jpg";
import nextArrow from "../../assets/images/survey/next-arrow.png";
import prevArrow from "../../assets/images/survey/previous-arrow.png";
import { Loader } from '../../components';
import ExtendTrainingsCard from '../../components/ExtendTrainingsCard/ExtendTrainingsCard';
import NoSurveys from '../../components/NoSurveys/NoSurveys';
import { searchListAPI } from '../../services/slices/searchSlice';
import Accordion from "react-bootstrap/Accordion";

const SearchTraining = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [dataMain, setData] = useState([]);
    const [searchListData, setSearchListData] = useState(null);

    const { loading } = useSelector((state) => state.search)
    const trainingRef = useRef();

    useEffect(() => {
        dispatch(searchListAPI({ type: 'trainings', input: '', page: 1, count: 50 })).then((res) => setSearchListData(res?.data?.results))
    }, [])

    const duration = (decimalTime) => {
        let hours = Math.floor(decimalTime);
        let minutes = Math.round((decimalTime - hours) * 60);
        return hours + "hrs " + minutes + "min";
    }

    useEffect(() => {
        if (searchListData?.length > 0) {
            setData([
                ...searchListData.filter(item => item.duration >= 1),
                ...searchListData.filter(item => item.duration < 1)
            ])
        }
    }, [searchListData])

    const handleTraining = ({ id }) => {
        navigate(`/explore-extend/training?id=${id}`)
    }

    return (
        <div>
            {loading && <Loader />}
            <Accordion>
                <Accordion.Item eventKey={`0`} key={0}>
                    <div className="">
                        <Accordion.Header>
                            <div className="w-100 d-flex">
                                <h1 className="header-2">Trainings</h1>
                            </div>
                        </Accordion.Header>
                        <Accordion.Body>
                            <div className="mx-3 d-flex justify-content-end gap-3">
                                <div className="dashboard-test-slider-image-container ">
                                    <img
                                        src={prevArrow}
                                        alt=""
                                        className="dashboard-test-slider-nav-image"
                                        onClick={() => (trainingRef.current.scrollLeft += -200)}
                                    />
                                </div>
                                <div className="dashboard-test-slider-image-container">
                                    <img
                                        src={nextArrow}
                                        alt=""
                                        className="dashboard-test-slider-nav-image"
                                        onClick={() => (trainingRef.current.scrollLeft += 200)}
                                    />
                                </div>
                            </div>
                            <div
                                className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
                                ref={trainingRef}
                            >
                                <div className="recommended-trainings-trainings-card-container dashboard-recommended-trainings-trainings-card-container">
                                    {(dataMain || [])?.map((data, index) => {
                                        return (
                                            <ExtendTrainingsCard
                                                // isSearch={data?.duration < 1 ? true : false}
                                                title={data?.name}
                                                image={data?.thumbnail || training1}
                                                buttonText="View Training"
                                                key={index}
                                                duration={duration(data?.duration)}
                                                coins={data.tokens_required}
                                                onClick={() => handleTraining({ id: data?.id })}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                            {searchListData?.length === 0 && (
                                <div className="recommended-projects-no-data-container">
                                    <NoSurveys text={`No Trainings found`} />
                                </div>
                            )}
                        </Accordion.Body>
                    </div>




                </Accordion.Item>

            </Accordion>

        </div>
    )
}

export default SearchTraining