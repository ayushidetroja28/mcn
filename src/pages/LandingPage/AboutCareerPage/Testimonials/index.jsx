import React from 'react'
import "./index.scss";
import { COLLAGE_1, COLLAGE_2, COLLAGE_3, DABEERUDDIN, RANA_PRATAP, RICHARD, SANTOSH_DAS } from '../../../../assets';
import ReactReadMoreReadLess from "react-read-more-read-less";


const Testimonials = () => {
    return (
        <div className='testimonials-page'>
            <section className="hero">
                <div className="container">
                    <h1>Learn From Industry Experts</h1>
                    <p>At mycareerNext, we're dedicated to helping professionals navigate their career paths with confidence, providing the tools, resources, and guidance needed to excel in today's dynamic job market.</p>
                </div>
            </section>

            <section className="testimonials">
                <div className="container">
                    <h2 className="section-heading">Our Expert Mentors</h2>
                    <p className="section-intro">Meet the accomplished professionals who bring real-world experience and academic excellence to our learning programs. Our mentors are passionate about helping you reach your career goals.</p>

                    <div className="mentors-grid">
                        <div className="mentor-card">
                            <div className="mentor-image">
                                <img src={RICHARD} alt="Richard Bryant" />
                            </div>
                            <div className="mentor-info">
                                <h3>Richard Bryant</h3>
                                <p>
                                    <ReactReadMoreReadLess
                                        charLimit={200}
                                        readMoreClassName="text-primary"
                                        readLessClassName="text-primary"
                                        readMoreText={"Read more"}
                                        readLessText={"Read less"}
                                    >
                                        {`Richard Bryant is a seasoned data scientist and educator with over eight years of expertise in advanced analytics, machine learning, and statistical methodologies. As a Senior Data Scientist at HCA Healthcare, he drives innovative projects like AutoML models for RN retention and predictive forecasting tools. Creator of the popular "RichardOnData" YouTube channel with 24,000+ subscribers, Richard shares practical tutorials on programming, statistics, and career development in data science.`}
                                    </ReactReadMoreReadLess>
                                </p>

                            </div>
                        </div>

                        <div className="mentor-card">
                            <div className="mentor-image">
                                <img src={DABEERUDDIN} alt="Dr. Dabeeruddin Syed" />
                            </div>
                            <div className="mentor-info">
                                <h3>Dr. Dabeeruddin Syed</h3>
                                <p>
                                    <ReactReadMoreReadLess
                                        charLimit={200}
                                        readMoreClassName="text-primary"
                                        readLessClassName="text-primary"
                                        readMoreText={"Read more"}
                                        readLessText={"Read less"}
                                    >
                                        {`Dr. Dabeeruddin Syed is a distinguished data scientist and machine learning expert with a strong foundation in research, academia, and industry. Currently a Senior Data Scientist at Deloitte, he specializes in applying cutting-edge machine learning and deep learning techniques to tackle complex business challenges. 
                                        With a Ph.D. in Electrical and Computer Engineering from Texas A&M University and multiple accolades like the Research Excellence Award, Dr. Syed has delivered impactful solutions in energy forecasting and anomaly detection.`}
                                    </ReactReadMoreReadLess>
                                </p>
                            </div>
                        </div>

                        <div className="mentor-card">
                            <div className="mentor-image">
                                <img src={RANA_PRATAP} alt="Rana Pratap Mukherjee" />
                            </div>
                            <div className="mentor-info">
                                <h3>Rana Pratap Mukherjee</h3>
                                <p>
                                    <ReactReadMoreReadLess
                                        charLimit={200}
                                        readMoreClassName="text-primary"
                                        readLessClassName="text-primary"
                                        readMoreText={"Read more"}
                                        readLessText={"Read less"}
                                    >
                                        {`Rana Pratap Mukherjee is an experienced data scientist, researcher, and technical mentor with a strong focus on bridging academia and industry through AI-driven innovation. A Ph.D. scholar specializing in Optimization, Deep Learning, and IoT, his work explores cutting-edge metaheuristic algorithms and neural network optimization.
                                        As a Lead Analyst at TCS, he brings over nine years of expertise in building scalable data solutions, developing robust data models, and translating data into actionable insights.`}
                                    </ReactReadMoreReadLess>
                                </p>
                            </div>
                        </div>

                        <div className="mentor-card">
                            <div className="mentor-image">
                                <img src={SANTOSH_DAS} alt="Dr. Santosh Das" />
                            </div>
                            <div className="mentor-info">
                                <h3>Dr. Santosh Das</h3>
                                <p>
                                    <ReactReadMoreReadLess
                                        charLimit={200}
                                        readMoreClassName="text-primary"
                                        readLessClassName="text-primary"
                                        readMoreText={"Read more"}
                                        readLessText={"Read less"}
                                    >
                                        {`Dr. Santosh Das is a passionate researcher, educator, and technical mentor with extensive experience in academia and research. Currently a Ph.D. Researcher at SWAN Lab, IIT Kharagpur, his work focuses on Blockchain, IoT, and Edge AI, with an emphasis on energy-efficient computing and green consensus protocols.
                                        As an Assistant Professor at OmDayal College of Engineering & Architecture, he mentors students in AI, Machine Learning, and Data Structures, supporting them in national-level competitions and technical projects.`}
                                    </ReactReadMoreReadLess>
                                </p>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="partnerships">
                <div className="container">
                    <h2 className="section-heading">College Partnerships</h2>
                    <div className="partnerships-content">
                        <p className="section-intro">We're proud to collaborate with leading educational institutions to bridge the gap between academia and industry. Our strategic partnerships enable us to provide specialized training and career opportunities to students.</p>

                        <div className="partnerships-grid">
                            <div className="partnership-card">
                                <div className="partnership-logo">
                                    <img src={COLLAGE_1} alt="College Logo" />
                                </div>
                                <h3>Shree Siddheshwar Women's College of Polytechnic</h3>
                                <p>Solapur</p>
                            </div>

                            <div className="partnership-card">
                                <div className="partnership-logo">
                                    <img src={COLLAGE_2} alt="College Logo" />
                                </div>
                                <h3>Shree Siddheshwar Women's College of Engineering</h3>
                                <p>Solapur</p>
                            </div>

                            <div className="partnership-card">
                                <div className="partnership-logo">
                                    <img src={COLLAGE_3} alt="College Logo" />
                                </div>
                                <h3>K. B. College Of Arts And Commerce For Women</h3>
                                <p>Thane</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta">
                <div className="container">
                    <h2>Start Your Career Journey Today</h2>
                    <p>Connect with our expert mentors and accelerate your career growth with personalized guidance tailored to your professional goals.</p>
                    {/* <a href="/mentorship" className="cta-button">Explore Mentorship Programs</a> */}
                </div>
            </section>
        </div>
    )
}

export default Testimonials