import React from 'react'
import "./index.scss";

const Refunds = () => {
    return (
        <div className='privacy-page'>
            <section className="privacy-header">
                <div className="container">
                    <h1>Refund & Cancellation Policy</h1>
                    <p>At MyCareerNext, we strive to ensure you are satisfied with our services. If our offerings do not meet your expectations, you may be eligible for a refund or cancellation under the conditions outlined below.</p>
                    <div className="effective-date">Effective Date: April 2025</div>

                </div>
            </section>

            <section className="privacy-content">
                <div className="container">
                    <div className="policy-container">


                        <div className="policy-section">
                            <h2>Refund Eligibility</h2>
                            <p>You are eligible for a refund if:</p>
                            <ul>
                                <li>The request is made within 30 days of your subscription or service purchase.</li>
                                <li>The services (e.g., courses, career tools, or other offerings) have not been fully utilized or consumed. Full utilization includes completing significant portions of the service, such as finishing a course or extensively using career resources.</li>
                            </ul>
                        </div>

                        <div className="policy-section">
                            <h2>How to Request a Refund or Cancellation</h2>
                            <p>To initiate a refund or cancellation:</p>
                            <ul>
                                <p>1.	Send an email to mcn-support@techknowledge.io with the subject line "Refund/Cancellation Request."</p>
                                <p>2.	Include your full name, the service or plan purchased, and the reason for your request.</p>
                                <p>3.	Our support team will review your request to confirm eligibility based on service usage.</p>
                            </ul>
                        </div>

                        <div className="policy-section">
                            <h2>Review and Processing</h2>
                            <ul>
                                <li>
                                    Upon receiving your request, we will review your account activity to verify that the service has not been fully utilized.
                                </li>
                                <li>
                                    If approved, the refund will be processed to your original payment method within 5-10 business days.
                                </li>
                                <li>
                                    You will receive an email confirmation once the refund and/or cancellation is complete.
                                </li>
                            </ul>
                        </div>

                        <div className="policy-section">
                            <h2>Non-Refundable Services</h2>
                            <p>Refunds or cancellations are not available for:</p>
                            <ul>
                                <li>
                                    Services that have been fully consumed or completed.
                                </li>
                                <li>
                                    Requests made after the 30-day eligibility period.
                                </li>
                            </ul>
                        </div>

                        <div className="policy-section">
                            <h2>Contact Us</h2>
                            <p>For any questions about this policy or your refund/cancellation request, please contact us at <strong>mcn-support@techknowledge.io</strong>.</p>
                            <p>We value your trust and are committed to providing a fair and transparent experience at MyCareerNext.</p>

                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}

export default Refunds