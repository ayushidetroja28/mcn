import React, { useState } from 'react'
import "./index.scss";
import { useNavigate } from 'react-router-dom';

const Careers = () => {

    const [toggale, setToggale] = useState(false);
    const navigate = useNavigate();

    return (
        <div className='careers-page'>
            <section className="pricing-header">
                <div className="container">
                    <h1>Pricing & Plans</h1>
                    <p>At MyCareerNext, we believe in making technical education accessible, focused, and results-driven. Whether you're preparing for certifications or aiming to land your dream tech role, our platform is built to help you succeed.</p>
                </div>
            </section>

            <section className="pricing-content">
                <div className="container">
                    {/* <!-- Pricing Toggle --> */}
                    <div className="pricing-toggle">
                        <span className="toggle-label monthly active">Monthly</span>
                        <label className="toggle-switch">
                            <input type="checkbox" id="billing-toggle" onChange={(e) => setToggale(e.target.checked)
                            } />
                            <span className="toggle-slider"></span>
                        </label>
                        <span className="toggle-label annual">Annually</span>
                        <span className="annual-discount">Save 16.7%</span>
                    </div>

                    <div className="plans-container">
                        {/* <!-- Personal Plan --> */}
                        <div className="pricing-card">
                            <h2 className="plan-name">For Students</h2>
                            <div className="user-count">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                                </svg>
                                <span>Individual</span>
                            </div>

                            <div className="plan-price">
                                {toggale === false ? <span className="price-monthly">₹1800</span> : <span className="price-annually">₹18000</span>}
                                <span className="period"> {toggale === false ? " per month" : " per year"}</span>
                            </div>
                            <p className="price-period">
                                {toggale === false ? <span className="period-text-monthly">Billed monthly. Cancel anytime.</span> : <span className="period-text-annually">Billed annually. Cancel anytime.</span>}
                            </p>

                            <a className="btn-subscription">
                                Start subscription
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white">
                                    <path d="M0 0h24v24H0z" fill="none" />
                                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                                </svg>
                            </a>

                            <ul className="feature-list mt-2">
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    Access to top Content
                                </li>
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    Certification preparation
                                </li>
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    Goal-focused plans
                                </li>
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    AI Interviews
                                </li>
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    Personalized Recommendations
                                </li>
                            </ul>
                        </div>

                        {/* <!-- Professional Plan --> */}
                        <div className="pricing-card">
                            <h2 className="plan-name">For Professionals</h2>
                            <div className="user-count">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                                </svg>
                                <span>Individual</span>
                            </div>

                            <div className="plan-price">
                                {toggale === false ? <span className="price-monthly">₹2400</span> : <span className="price-annually">₹24000</span>}

                                <span className="period">{toggale === false ? " per month" : " per year"} </span>
                            </div>
                            <p className="price-period">
                                {toggale === false ? <span className="period-text-monthly">Billed monthly. Cancel anytime.</span> : <span className="period-text-annually">Billed annually. Cancel anytime.</span>}

                            </p>

                            <a className="btn-subscription">
                                Start subscription
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white">
                                    <path d="M0 0h24v24H0z" fill="none" />
                                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                                </svg>
                            </a>

                            <ul className="feature-list mt-2">
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    Access to top Content
                                </li>
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    Certification preparation
                                </li>
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    Goal-focused plans
                                </li>
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    AI Interviews
                                </li>
                                <li className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                        <path d="M0 0h24v24H0z" fill="none" />
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                    </svg>
                                    Personalized Recommendations
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="cta-section">
                        <h2>Ready to start your journey?</h2>
                        <p>Click below to sign up and unlock your personal learning path</p>
                        <div onClick={() => navigate("/signup/candidate")} className="btn-cta">Get Started Now</div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Careers