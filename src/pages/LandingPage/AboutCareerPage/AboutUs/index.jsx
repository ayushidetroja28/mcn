import React from 'react'
import "./index.scss";
import { INNOVATION_PANA } from '../../../../assets';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
    const navigate = useNavigate();
    return (
        <div className='about-page'>
            <section className="hero">
                <div className="container">
                    <h1>Empowering Your Career Journey</h1>
                    <p>At mycareerNext, we're dedicated to helping professionals navigate their career paths with confidence, providing the tools, resources, and guidance needed to excel in today's dynamic job market.</p>
                </div>
            </section>

            <section className="mission">
                <div className="container">
                    <div className="mission-content">
                        <div className="mission-text">
                            <h2>Our Mission</h2>
                            <ul className="mission-list">
                                <li>Democratize high-quality education by making it affordable and easily accessible</li>
                                <li>Bridge the gap between education and industry requirements through practical learning</li>
                                <li>Transform freshers into job-ready professionals through structured training and guidance</li>
                                <li>Create perfect matches between candidates and jobs by aligning skills with opportunities</li>
                                <li>Provide continuous career guidance to help professionals reach their full potential</li>
                                <li>Reduce the 3-6 month training period typically needed for new hires to become productive</li>
                            </ul>
                        </div>
                        <div className="mission-image">
                            <img src={INNOVATION_PANA} alt="Career Development Journey" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="offerings">
                <div className="container">
                    <h2>Our Offerings</h2>
                    <div className="offerings-grid">
                        <div className="offering-card">
                            <h3>Career Enhancement Plan (CEP)</h3>
                            <p>A comprehensive career development program featuring:</p>
                            <ul className="offering-list">
                                <li>Cutting-edge courses in AI, ML, and other in-demand technologies</li>
                                <li>Hands-on projects with online coding environments and integrated development tools</li>
                                <li>Skill-based assessment tests with instant evaluation</li>
                                <li>Mentorship sessions with industry veterans</li>
                                <li>AI-driven interview preparation and feedback</li>
                                <li>Resume-based interview simulations</li>
                            </ul>
                        </div>
                        <div className="offering-card">
                            <h3>Training & Development</h3>
                            <ul className="offering-list">
                                <li>Regularly updated curriculum aligned with market trends</li>
                                <li>"Do It Yourself" hands-on coding approach</li>
                                <li>Domain-specific skill development programs</li>
                                <li>Comprehensive AI-driven feedback on assignments</li>
                            </ul>
                        </div>
                        <div className="offering-card">
                            <h3>Career Guidance</h3>
                            <ul className="offering-list">
                                <li>Personalized learning paths with proper guidance</li>
                                <li>Expert mentoring from industry professionals</li>
                                <li>Career path planning and industry expectations guidance</li>
                                <li>Skill-matching job recommendations</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="who-we-are">
                <div className="container">
                    <h2>Who We Are</h2>
                    <div className="who-we-are-content">
                        <div className="who-we-are-text">
                            <ul className="who-we-are-list">
                                <li>An analytics-focused organization founded by industry veterans with over 25 years of experience</li>
                                <li>A team passionate about technology and quality education</li>
                                <li>Pioneers in combining AI-driven insights with human wisdom to develop candidates' potential</li>
                                <li>Founded with the vision to solve critical problems in education and employment</li>
                                <li>A platform that truly cares for your career advancement and success</li>
                            </ul>
                        </div>
                        {/* <div className="who-we-are-image">
                            <img src="/api/placeholder/500/350" alt="Our Team" />
                        </div> */}
                    </div>
                </div>
            </section>

            <section className="cta">
                <div className="container">
                    <h2>Start Your Career Journey Today</h2>
                    <p>Whether you're looking to upskill, change careers, or accelerate your professional growth, mycareerNext provides the resources and support you need to succeed.</p>
                    <div className="cta-button" onClick={() => navigate("/signup/candidate")}>Get Started</div>
                </div>
            </section>
        </div>
    )
}

export default AboutUs