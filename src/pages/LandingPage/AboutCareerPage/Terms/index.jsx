import React from 'react'
import "./index.scss";
import { useNavigate } from 'react-router-dom';

const Terms = () => {
    const navigate = useNavigate();
    return (
        <div className='privacy-page'>
            <section className="privacy-header">
                <div className="container">
                    <h1>Terms & Conditions</h1>
                    <p>By accessing or using MyCareerNext, you agree to these Terms of Use. If you do not agree, please do not use our services.</p>
                    <div className="effective-date">Effective Date: April 2025</div>
                </div>
            </section>

            <section className="privacy-content">
                <div className="container">
                    <div className="policy-container">

                        <div className="policy-section">
                            <h2>1. Information We Collect</h2>
                            <ul>
                                <li>These terms form a binding agreement between you (individual or entity) and MyCareerNext.</li>
                                <li>Services include career courses, mentorship, job guidance, and related content.</li>
                            </ul>
                        </div>
                        <div className="policy-section">
                            <h2>2.	User Responsibilities</h2>
                            <ul>
                                <li>Provide accurate, current information during registration.</li>
                                <li>Keep your account password secure; you are responsible for all account activities.</li>
                                <li>Use services for personal, non-commercial purposes unless authorized.</li>
                            </ul>
                        </div>
                        <div className="policy-section">
                            <h2>3.	Acceptable Use</h2>
                            <ul>
                                <li>Do not engage in illegal activities, harassment, or misuse of platform content.</li>
                                <li>Do not reproduce, distribute, or modify platform content without permission.</li>
                            </ul>
                        </div>
                        <div className="policy-section">
                            <h2>4.	Content Ownership</h2>
                            <ul>
                                <li>You retain ownership of content you submit (e.g., profiles, feedback).</li>
                                <li>You grant MyCareerNext a worldwide, non-exclusive, royalty-free license to use, host, and display your content for service delivery.</li>
                            </ul>
                        </div>
                        <div className="policy-section">
                            <h2>5.	Intellectual Property</h2>
                            <ul>
                                <li>All platform content (courses, materials, logos) is owned by MyCareerNext or its licensors.</li>
                                <li>You may not copy, sell, or distribute our content without written consent.</li>
                            </ul>
                        </div>
                        <div className="policy-section">
                            <h2>6.	Account Termination.Concurrent</h2>
                            <ul>
                                <li>We may suspend or terminate your account for violating these terms.</li>
                                <li>You may close your account at any time by contacting support.</li>
                            </ul>
                        </div>
                        <div className="policy-section">
                            <h2>7.	Liability Disclaimer</h2>
                            <ul>
                                <li>Services are provided “as is” without warranties.</li>
                                <li>MyCareerNext is not liable for damages arising from your use of the platform or third-party content.</li>
                            </ul>
                        </div>
                        <div className="policy-section">
                            <h2>8.	Changes to Terms</h2>
                            <ul>
                                <li>We may update these terms at any time by posting the revised version on our website.</li>
                                <li>Continued use after changes implies acceptance.</li>
                            </ul>
                        </div>
                        <div className="policy-section">
                            <h2>9.	Contact Us</h2>
                            <ul>
                                <li>For questions, contact us at mcn-support@techknowledge.io</li>
                            </ul>
                        </div>

                        <h6>For additional policies, see our <span className='text-primary cursor-pointer' onClick={() => navigate("/privacy-policy")}>Privacy Policy.</span></h6>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Terms