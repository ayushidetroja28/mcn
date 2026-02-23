import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Col, Modal, ModalBody, Row } from 'reactstrap';
import training1 from "../../assets/images/photoshop.jpg";
import { ButtonComponent, Loader } from '../../components';
import NoSurveys from '../../components/NoSurveys/NoSurveys';
import CustomPagination from '../../components/Table/CustomTable';
import TrainingsCard from '../../components/TrainingsCard/TrainingsCard';
import { getTrainingOperationApi } from '../../services/slices/trainingSlice';
import ReactPlayer from 'react-player';
import * as Icon from "react-feather";
import { inVideoSearchListPI } from '../../services/slices/searchSlice';
import InVideoCard from '../../components/InVideoCard/InVideoCard';
import { CloseIcon } from '../../assets';

const SearchVideos = ({ search, setCurrentPage, currentPage, callSearchAPI }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [perPage, setPerPage] = useState(12);
    const { searchListMainData, loading } = useSelector((state) => state.search)
    const [modal, setModal] = useState(false);
    const playVideo = useRef(false);
    const [currentUrl, setCurrentUrl] = useState();
    const [name, setName] = useState("");
    const playerRef = useRef();
    const [modalSize, setModalSize] = useState('modal-xl');
    const [videoSearch, setVideoSearch] = useState('');
    const [videoSearchData, setVideoSearchData] = useState([]);
    const [searchData, setSearchData] = useState('');
    const [startTime, setStartTime] = useState('00:00:00');


    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        callSearchAPI({ page: pageNumber, count: perPage })
    };

    const duration = (decimalTime) => {
        let hours = Math.floor(decimalTime);
        let minutes = Math.round((decimalTime - hours) * 60);
        return hours + "hrs " + minutes + "min";
    }

    const clickOnTraining = ({ url, name }) => {
        setName(name);
        setCurrentUrl(url);
        setModalSize('modal-xl');
        setModal(true);
    }

    const clickOnVideoSearch = ({ url, name, timestamp }) => {
        setName(name);
        setCurrentUrl(`https://player.vimeo.com/video/${url}`);
        setStartTime("00:" + timestamp?.split(" - ")?.[0]);
        setModalSize('modal-xl');
        setModal(true);

    }

    useEffect(() => {
        const handleEscKey = (event) => {
            if (event.key === 'Escape' && modal) {
                // Toggle between modal-xl and modal-lg
                setModalSize('modal-lg');
            }
        };

        if (modal) {
            document.addEventListener('keydown', handleEscKey);
        }

        return () => {
            document.removeEventListener('keydown', handleEscKey);
        };
    }, [modal, modalSize]);

    const callVideoSearchAPI = () => {
        dispatch(inVideoSearchListPI({ query: videoSearch })).then((res) => {
            setSearchData(videoSearchData);
            if (res?.data?.results?.length > 0) {
                setVideoSearchData(res?.data?.results || [])
            } else {
                setVideoSearchData([]);
            }

        })
    }

    const getSecond = (time) => {
        return Math.trunc(new Date('1970-01-01T' + time + 'Z')?.getTime() / 1000);
    }


    const videoMoal = (
        <Modal
            isOpen={modal}
            // toggle={() => {
            //     setModal(!modal);
            // }}
            className={`modal-dialog-centered ${modalSize}`}
        >
            <ModalBody className="pb-3 px-sm-3" >

                <div className='d-flex justify-content-between'>
                    <div className="header-3 modal-name my-3 text-start" id='profile_delete_modal_header'>
                        {name || "Video"}
                    </div>
                    {/* <div
                        className=""
                        style={{
                            width: "16px",
                            height: "16px",
                            top: "14px",
                            right: "12px",
                        }}
                    > {isFullScreen ? <Icon.Minimize2 className="ficon my-auto cursor-pointer" size={20} onClick={() => exitFullScreen()} /> : <Icon.Maximize2 className="ficon my-auto cursor-pointer" size={20} onClick={() => enterFullScreen()} />}</div> */}

                </div>
                <div className="text-start modal-description border border-1" id='profile_delete_modal_data'>
                    <ReactPlayer
                        ref={playerRef}
                        controls
                        width={"100%"}
                        height={"500px"}
                        url={currentUrl}
                        onReady={(data) => {
                            playVideo.current = true;
                            playerRef.current.seekTo(getSecond(startTime) || 0, "seconds");
                        }}
                        onPause={() => playVideo.current = false}
                        onPlay={() => playVideo.current = true}
                        playing={playVideo.current}
                    //   onProgress={(data) => videoPlayed.current = data.playedSeconds}
                    //   onEnded={setNextVideo}
                    />
                </div>

                <div className="mt-4 d-flex justify-content-end align-items-end">
                    <ButtonComponent
                        id='profile_delete_modal_cancel_btn'
                        className="cancel-btn"
                        name="CLOSE"
                        color="white"
                        variant="outline-primary"
                        onClick={() => setModal(false)}
                    />
                </div>

            </ModalBody>
        </Modal>
    )


    return (
        <div>
            {loading && <Loader />}
            {videoMoal}
            <hr className='m-0' />

            <div className="search-box ms-3 my-3">
                <div className="table-search d-flex bg-white border border-1 rounded rounded-0 " style={{ width: "100%" }}>
                    <Icon.Video className="ficon my-auto" size={16} />
                    <input
                        placeholder={`Search within video content & transcripts`}
                        className="form-control"
                        onChange={(e) => {
                            setVideoSearch(e.target.value)
                        }}
                        value={videoSearch}
                        onKeyDown={(e) => {
                            e.key === "Enter" && callVideoSearchAPI()
                        }}
                    />

                    <div className='d-flex gap-1'>
                        {videoSearch && <img
                            className="question-tip-close-icon my-auto"
                            src={CloseIcon}
                            height={16}
                            alt="close"
                            onClick={() => { setVideoSearch(""); setSearchData(""); callSearchAPI({ page: 1, count: perPage }) }}
                        />}
                        <div className='my-auto'>
                            <p style={{ color: "#d71d1d", fontSize: "10px", fontWeight: "600", backgroundColor: "#a519192e" }} className='px-1 rounded rounded-1 text-no-wrap my-auto'>Find exact moments</p>
                        </div>
                    </div>

                </div>
            </div>
            <hr className='m-0' />
            <Row className="match-height">
                {searchData ? <>

                    {(videoSearchData || []).map((data, index) => {
                        return (
                            <Col sm="12" md="6" lg="4" xl="3" className="mt-2">
                                <InVideoCard
                                    image={'no_image'}
                                    title={data?.title}
                                    buttonText="View Video"
                                    key={index}
                                    onClick={() => clickOnVideoSearch({ url: data?.video_id, name: data?.title, timestamp: data?.timestamp })}
                                />
                            </Col>
                        );
                    })}

                    {videoSearchData?.length === 0 && (
                        <div className="recommended-projects-no-data-container">
                            <NoSurveys text={`No Video found`} />
                        </div>
                    )}
                </> : <>
                    {(searchListMainData?.results || []).map((data, index) => {
                        return (
                            data?.video_url && <Col sm="12" md="6" lg="4" xl="3" className="mt-2">
                                <TrainingsCard
                                    isSearch={data?.duration < 0.02 ? true : false}
                                    title={data?.name}
                                    image={data?.thumbnail || "no_image"}
                                    level={data?.level}
                                    buttonText="View Video"
                                    key={index}
                                    duration={duration(data?.duration)}
                                    onClick={() => clickOnTraining({ url: data?.video_url, name: data?.name })}
                                />
                            </Col>
                        );
                    })}
                </>}
            </Row>

            {searchListMainData?.results?.length === 0 && (
                <div className="recommended-projects-no-data-container">
                    <NoSurveys text={`No Video found`} />
                </div>
            )}
            {videoSearchData?.length === 0 && <div>
                <CustomPagination
                    totalCount={searchListMainData?.total || 0}
                    pageNumber={currentPage}
                    perPage={perPage}
                    handlePageChange={handlePageChange}
                />

            </div>}
        </div>
    )
}

export default SearchVideos