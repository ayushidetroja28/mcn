import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { ButtonComponent, Loader } from '../../components';
import { getCEPDataAPI } from '../../services/slices/cepSlice';

const CreditCourseLandingPage = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { getCEPData, loading } = useSelector((state) => state.cep)
    const [mainData, setMainData] = useState([]);
    const settings = {
        // dots: true,
        // infinite: true,
        // speed: 500,
        autoplay: false,
        autoplaySpeed: 2000,
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    useEffect(() => {
        dispatch(getCEPDataAPI());
    }, [])

    const trainingRef = useRef();


    const onClickCard = (item) => {
        navigate(`/explore-extend/plan/${item?.id}`);
    }

    useEffect(() => {
        if (getCEPData?.length > 0) {
            let a = [];
            getCEPData?.map((item, index) => {
                if (item?.plan_name === "PAHSUS Credit Plan") {
                    item?.description?.cta_section?.course_fee && a.push(item)
                }
            })

            setMainData(a);
        }
    }, [getCEPData])
    console.log("--------mainData-------", mainData);

    return (
        <div>

            {loading && <Loader />}
            <Slider {...settings}>
                {(mainData || []).map((item, index) => {
                    return (

                        <div className="p-1 mt-5 mb-4 px-3">
                            <div className="rounded rounded-3 shadow shadow-md p-2 people-card" style={{ height: "250px", backgroundColor: index === 0 ? "#e1f4ff" : index === 1 ? "#daffe4" : index === 2 ? "#fedac6" : "#eaeaff" }}>
                                <div className="d-flex flex-column justify-content-between h-100">

                                    <div className="d-flex flex-column ms-1 my-auto">

                                        <div className="sub-head mt-1" style={{ fontSize: "18px" }}>{item?.name}</div>
                                        <p><div className="sub-sub-head description-css" dangerouslySetInnerHTML={{ __html: item?.description?.course_overview.description }} /></p>


                                    </div>
                                    <div className=' d-flex justify-content-end align-items-end'>
                                        <ButtonComponent
                                            name={"VIEW DETAILS"}
                                            size="sm"
                                            variant="outline-primary"
                                            onClick={() => { onClickCard(item) }}
                                        />
                                    </div>
                                </div>


                            </div>


                        </div>

                    )
                })}




            </Slider>
        </div>
    )
}

export default CreditCourseLandingPage