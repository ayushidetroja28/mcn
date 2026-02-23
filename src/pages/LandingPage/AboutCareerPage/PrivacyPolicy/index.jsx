import React from 'react'
import "./index.scss";

const PrivacyPolicy = () => {
    return (
        <div className='privacy-page'>
            <section className="privacy-header">
                <div className="container">
                    <h1>Privacy Policy</h1>
                    <p>At MyCareerNext, we are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and protect the personal information you provide when using our e-learning platform and services.</p>
                    <div className="effective-date">Effective Date: April 2025</div>
                </div>
            </section>

            <section className="privacy-content">
                <div className="container">
                    <div className="policy-container">
                        <div className="policy-section">
                            <h2>1. Information We Collect</h2>
                            <p>We collect the following types of information when you interact with our website or use our services:</p>

                            <div className="policy-subsection">
                                <h3>a. Personal Information</h3>
                                <ul>
                                    <li>Full Name</li>
                                    <li>Email Address</li>
                                    <li>Phone Number</li>
                                    <li>Date of Birth</li>
                                    <li>Educational Background</li>
                                    <li>Location (City/State/Country)</li>
                                </ul>
                            </div>

                            <div className="policy-subsection">
                                <h3>b. Account and Usage Data</h3>
                                <ul>
                                    <li>Login details and account preferences</li>
                                    <li>Course progress and completion status</li>
                                    <li>Test results and assignment submissions</li>
                                    <li>Feedback, comments, and queries submitted on the platform</li>
                                </ul>
                            </div>

                            <div className="policy-subsection">
                                <h3>c. Payment Information</h3>
                                <ul>
                                    <li>Billing name and address (if applicable)</li>
                                    <li>Payment transaction IDs</li>
                                </ul>
                                <div className="policy-note">
                                    <p><strong>Note:</strong> We do not store card or bank details. Payments are processed through secure third-party gateways like Razorpay.</p>
                                </div>
                            </div>

                            <div className="policy-subsection">
                                <h3>d. Device and Technical Information</h3>
                                <ul>
                                    <li>IP address</li>
                                    <li>Browser type</li>
                                    <li>Device type and operating system</li>
                                    <li>Referring/exit pages and clickstream data</li>
                                </ul>
                            </div>
                        </div>

                        <div className="policy-section">
                            <h2>2. How We Use Your Information</h2>
                            <p>We use the collected information to:</p>
                            <ul>
                                <li>Provide and personalize your learning experience</li>
                                <li>Communicate updates, new courses, or important notices</li>
                                <li>Process payments and manage your account</li>
                                <li>Analyze user behavior to improve content and features</li>
                                <li>Respond to your queries and offer customer support</li>
                                <li>Comply with legal obligations</li>
                            </ul>
                        </div>

                        <div className="policy-section">
                            <h2>3. How We Share Your Information</h2>
                            <p>We do not sell or rent your personal information. We may share information only under the following circumstances:</p>
                            <ul>
                                <li>With trusted service providers (like payment processors, cloud storage, etc.) who help operate our platform</li>
                                <li>When required by law, regulation, or legal process</li>
                                <li>To protect our legal rights or prevent fraud and abuse</li>
                                <li>With your explicit consent, for any other purpose</li>
                            </ul>
                        </div>

                        <div className="policy-section">
                            <h2>4. Data Security</h2>
                            <p>We implement industry-standard security measures to protect your data from unauthorized access, misuse, or disclosure. However, no method of transmission over the internet or electronic storage is 100% secure.</p>
                        </div>

                        <div className="policy-section">
                            <h2>5. Cookies and Tracking</h2>
                            <p>We use cookies and similar technologies to enhance your experience, analyze usage, and provide tailored content. You can manage cookie preferences through your browser settings.</p>
                        </div>

                        <div className="policy-section">
                            <h2>6. Your Rights</h2>
                            <p>You have the right to:</p>
                            <ul>
                                <li>Access and update your personal information</li>
                                <li>Request data deletion (subject to legal and contractual obligations)</li>
                                <li>Withdraw consent for marketing communications</li>
                                <li>Contact us regarding privacy concerns at: <span className="contact-email">mcn-support@techknowledge.io</span></li>
                            </ul>
                        </div>

                        <div className="policy-section">
                            <h2>7. Children's Privacy</h2>
                            <p>Our platform is intended for students aged 13 and above. We do not knowingly collect data from children under 13. If we become aware of such data, we will delete it promptly.</p>
                        </div>

                        <div className="policy-section">
                            <h2>8. Changes to This Policy</h2>
                            <p>We may update this policy from time to time. Any significant changes will be communicated via email or website notice. Please review this page periodically.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default PrivacyPolicy