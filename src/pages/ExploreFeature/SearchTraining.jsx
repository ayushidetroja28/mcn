import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Col, Row } from 'reactstrap';
import training1 from "../../assets/images/photoshop.jpg";
import { Loader } from '../../components';
import NoSurveys from '../../components/NoSurveys/NoSurveys';
import CustomPagination from '../../components/Table/CustomTable';
import TrainingsCard from '../../components/TrainingsCard/TrainingsCard';
import { getTrainingOperationApi } from '../../services/slices/trainingSlice';

const SearchTraining = ({ search, setCurrentPage, currentPage, callSearchAPI }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [perPage, setPerPage] = useState(12);
    const [dataMain, setData] = useState([]);
    const { searchListMainData, loading } = useSelector((state) => state.search)
    const { getTrainingOperationData } = useSelector((state) => state.training);

    useEffect(() => {
        dispatch(getTrainingOperationApi("ongoing"));
    }, [])

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        callSearchAPI({ page: pageNumber, count: perPage })
    };

    const duration = (decimalTime) => {
        let hours = Math.floor(decimalTime);
        let minutes = Math.round((decimalTime - hours) * 60);
        return hours + "hrs " + minutes + "min";
    }

    const clickOnTraining = (id) => {
        let instance_id = null;
        getTrainingOperationData?.map((item) => {
            if (item?.training_id === id) {
                instance_id = item?.id
            }
        })
        if (instance_id) {
            navigate(`/trainings_in_progress/resume?id=${instance_id}`)
        } else {
            navigate(`/training_overview/training?id=${id}`)
        }
    }
    useEffect(() => {
        if (searchListMainData?.results?.length > 0) {
            setData([
                ...searchListMainData?.results.filter(item => item.duration >= 0.02),
                ...searchListMainData?.results.filter(item => item.duration < 0.02)
            ])
        } else {
            setData([]);
        }
    }, [searchListMainData?.results])

    return (
        <div>
            {loading && <Loader />}
            <Row className="match-height">
                {(dataMain || []).map((data, index) => {
                    return (
                        <Col sm="6" md="4" lg="3" className="mt-2">
                            <TrainingsCard
                                // isSearch={data?.duration < 0.02 ? true : false}
                                title={data?.name}
                                image={data?.thumbnail || training1}
                                level={data?.level}
                                buttonText="View Training"
                                key={index}
                                duration={duration(data?.duration)}
                                onClick={() => clickOnTraining(data?.id)}
                            />
                        </Col>
                    );
                })}
            </Row>

            {searchListMainData?.results?.length === 0 && (
                <div className="recommended-projects-no-data-container">
                    <NoSurveys text={`No Trainings found`} />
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

export default SearchTraining