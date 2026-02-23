import moment from 'moment';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const FooterContent = () => {
    const navigate = useNavigate();
    return (
        <div className='footer-component'>
            <footer>
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-info">
                            <div className="footer-logo">
                                <div className="">
                                    <span className="myCareerNext cursor-pointer" onClick={() => {
                                        navigate("/");
                                    }}>
                                        <span className="my-text text-primary" style={{ fontSize: "24px" }}>my</span>
                                        <span className="career-text text-warning" style={{ fontSize: "24px" }}>CareerNext</span>
                                    </span>
                                </div>

                            </div>
                            <p>Empowering professionals to build meaningful careers through expert guidance and innovative learning resources.</p>
                            <p>Email: mcn-support@techknowledge.io</p>
                            <p>Phone: +91-8433524752</p>
                        </div>
                        <div className="footer-links">
                            <h3>Support</h3>
                            <ul>
                                <li><a onClick={() => { navigate("/contact-us") }}>Contact Us</a></li>
                                <li><a onClick={() => { navigate("/privacy-policy") }}>Privacy Policy</a></li>
                                <li><a onClick={() => { navigate("/terms") }}>Terms and Conditions</a></li>
                                <li><a onClick={() => { navigate("/refund-cancellation") }}>Refund and Cancellation Policy</a></li>
                            </ul>
                        </div>
                        <div className="footer-links">
                            <h3>Company</h3>
                            <ul>
                                <li><a onClick={() => { navigate("/about-us") }}>About Us</a></li>
                                <li><a onClick={() => { navigate("/plans") }}>Pricing and Plans</a></li>
                                <li><a onClick={() => { navigate("/testimonials") }}>Testimonials</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="copyright">
                        <p>&copy; {moment(new Date()).format("yyyy")} mycareerNext. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default FooterContent