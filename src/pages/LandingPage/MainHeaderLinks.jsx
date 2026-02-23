import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-scroll';
import { Menu, Menu_Landing } from '../../assets';
import { Offcanvas, OffcanvasBody, OffcanvasHeader } from 'reactstrap';
import './LandingPage.scss';

const MainHeaderLinks = ({ selectedTab }) => {
    const navigate = useNavigate();
    const [show, setShow] = useState(false);

    return (
        <>
            <div className="header-left d-flex mb-4" style={{ marginTop: "-30px" }}>
                <div className="landing-header-open-icon">
                    <img
                        className="my-auto ms-2 cursor-pointer"
                        src={Menu_Landing}
                        width={18}
                        onClick={() => setShow(true)}
                    />
                </div>

            </div>

            <Offcanvas isOpen={show} className="canvas-width">
                <OffcanvasHeader>
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                        onClick={() => setShow(false)}
                    ></button>
                </OffcanvasHeader>
                <OffcanvasBody className="landing-page custom-side-header">
                    <div className='landing-header-nav'>
                        <nav>
                            <ul className='d-flex flex-column'>
                                <li><a className={`cursor-pointer ${selectedTab === 0 ? "selected" : ""}`} onClick={() => { navigate("/about-us"); setShow(false) }}>About us</a></li>
                                <li><a className={`cursor-pointer ${selectedTab === 2 ? "selected" : ""}`} onClick={() => { navigate("/plans"); setShow(false) }}>Pricing and Plans</a></li>
                                <li><a className={`cursor-pointer ${selectedTab === 4 ? "selected" : ""}`} onClick={() => { navigate("/testimonials"); setShow(false) }}>Testimonials</a></li>
                                <li><a className={`cursor-pointer ${selectedTab === 1 ? "selected" : ""}`} onClick={() => { navigate("/privacy-policy"); setShow(false) }}>Privacy Policy</a></li>
                                <li><a className={`cursor-pointer ${selectedTab === 3 ? "selected" : ""}`} onClick={() => { navigate("/contact-us"); setShow(false) }}>Contact Us</a></li>
                                <li><a className={`cursor-pointer ${selectedTab === 5 ? "selected" : ""}`} onClick={() => { navigate("/blog"); setShow(false) }}>Blog</a></li>
                            </ul>
                        </nav>
                    </div>
                </OffcanvasBody>
            </Offcanvas>
            <div className='landing-header-option'>
                <div className='landing-header-nav w-100'>
                    <nav>
                        <ul>
                            <li><a className={`cursor-pointer ${selectedTab === 0 ? "selected" : ""}`} onClick={() => { navigate("/about-us") }}>About us</a></li>
                            <li><a className={`cursor-pointer ${selectedTab === 2 ? "selected" : ""}`} onClick={() => { navigate("/plans") }}>Pricing and Plans</a></li>
                            <li><a className={`cursor-pointer ${selectedTab === 4 ? "selected" : ""}`} onClick={() => { navigate("/testimonials") }}>Testimonials</a></li>
                            <li><a className={`cursor-pointer ${selectedTab === 1 ? "selected" : ""}`} onClick={() => { navigate("/privacy-policy") }}>Privacy Policy</a></li>
                            <li><a className={`cursor-pointer ${selectedTab === 3 ? "selected" : ""}`} onClick={() => { navigate("/contact-us") }}>Contact Us</a></li>
                            <li><a className={`cursor-pointer ${selectedTab === 5 ? "selected" : ""}`} onClick={() => { navigate("/blog") }}>Blog</a></li>
                        </ul>
                    </nav>
                </div>

            </div>
        </>
        // <div className="header d-flex landing-header gap-5 overflow-y-scroll">
        //     <Link
        //         activeClass="active"
        //         to=""
        //         spy={true}
        //         smooth={true}
        //         offset={50}
        //         duration={300}
        //     >
        //         <div onClick={() => navigate("/about-us")} className={`text-no-wrap cursor-pointer `}>About us</div>&nbsp;&nbsp;
        //     </Link>
        //     <Link
        //         activeClass="active"
        //         to=""
        //         spy={true}
        //         smooth={true}
        //         offset={50}
        //         duration={300}
        //     >
        //         <div onClick={() => navigate("/careers")} className={`text-no-wrap cursor-pointer`}>Pricing and Plans</div>&nbsp;&nbsp;
        //     </Link>
        //     <Link
        //         activeClass="active"
        //         to=""
        //         spy={true}
        //         smooth={true}
        //         offset={50}
        //         duration={300}
        //     >
        //         <div onClick={() => navigate("/testimonials")} className={`text-no-wrap cursor-pointer`}>Testimonials</div>&nbsp;&nbsp;
        //     </Link>
        //     <Link
        //         activeClass="active"
        //         to=""
        //         spy={true}
        //         smooth={true}
        //         offset={50}
        //         duration={300}
        //     >
        //         <div onClick={() => navigate("/privacy-policy")} className={`text-no-wrap cursor-pointer`}>Privacy Policy</div>&nbsp;&nbsp;
        //     </Link>
        //     <Link
        //         activeClass="active"
        //         to=""
        //         spy={true}
        //         smooth={true}
        //         offset={50}
        //         duration={300}
        //     >
        //         <div onClick={() => window.open(`/blog`, '_blank').focus()} className={`text-no-wrap cursor-pointer `}>Blog</div>&nbsp;&nbsp;
        //     </Link>
        //     <Link
        //         activeClass="active"
        //         to="recruiter"
        //         spy={true}
        //         smooth={true}
        //         offset={50}
        //         duration={300}
        //     >
        //         <div onClick={() => navigate("/contact-us")} className={`text-no-wrap cursor-pointer `}>Contact Us</div>&nbsp;&nbsp;
        //     </Link>
        // </div>
    )
}

export default MainHeaderLinks