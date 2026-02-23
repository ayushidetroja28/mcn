import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Col, Row } from 'reactstrap';
import { ButtonComponent, Loader } from '../../components';
import { getBlogAPI, setSingleBlogData } from '../../services/slices/blogSlics';
import SignupSigninDropdown from '../LandingPage/SignupSigninDropdown';
import MainHeaderLinks from '../LandingPage/MainHeaderLinks';
import FooterContent from '../LandingPage/FooterContent';
import dateImage2 from "../../assets/images/survey/calendar-dark.png";

const BlogList = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [value, setValue] = useState(null);

    const { loading, getBlogData } = useSelector((store) => store.blog);

    useEffect(() => {
        dispatch(getBlogAPI());
    }, [])

    return (
        <div>
            {loading && <Loader />}
            <div className='landing-page'>
                <div className="main position-fixed top-0 top-bar" style={{ background: "#FFFFFF" }}>
                    <div className="logWrapper cursor-pointer" onClick={() => navigate("/")}>

                        <span className="myCareerNext">
                            <span className="my-text text-primary">my</span>
                            <span className="career-text text-warning">CareerNext</span>
                        </span>
                    </div>
                    <MainHeaderLinks selectedTab={5} />
                    <SignupSigninDropdown setValue={setValue} value={value} />
                </div>
            </div>
            <div className='padding-top-responsive'>
                <div className="list-div px-5" style={{ marginTop: "100px" }}>
                    <Row className='match-height'>
                        {
                            (getBlogData || [])?.map((d, i) => {
                                return (
                                    <Col md="6" className="">
                                        <div key={i} className="mb-4 h-100">
                                            <div className='p-3 shadow shadow-sm rounded rounded-3 border border-1 h-100 d-flex justify-content-between flex-column'>
                                                <div>
                                                    <div className='d-flex gap-1'>
                                                        <img src={dateImage2} alt="date" className="my-auto project-detail-date-image" />
                                                        <span className='text-3 project-detail-date-text'>{moment.utc(d?.updated_at).local().format('DD MMM YYYY')}</span>
                                                    </div>
                                                    <h3 className="list-title mt-2 mb-3" id={`blog_name_${i}`}>
                                                        {d?.post_topic}
                                                    </h3>
                                                    <div className='text-3 text-secondary'>
                                                        {"In the rapidly evolving world of artificial intelligence (AI), the term black box often surfaces, highlighting a significant challenge: the lack of transparency in AI decision-making processes."}
                                                    </div>
                                                </div>
                                                <div style={{ marginLeft: "-5px" }} className='mt-3'>
                                                    <ButtonComponent
                                                        id='btn_blog_edit'
                                                        type="button"
                                                        name="Read More"
                                                        size="md"
                                                        variant="primary"
                                                        onClick={() => { setSingleBlogData(); window.open(`/blog/${d?.id}`, '_blank').focus() }}
                                                    />
                                                </div>


                                            </div>
                                        </div>
                                    </Col>
                                );
                            })
                        }
                    </Row>
                </div>
            </div>
            <FooterContent />
        </div>
    )
}

export default BlogList