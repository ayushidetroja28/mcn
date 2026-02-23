import React from 'react';
import { useNavigate } from 'react-router';
import { Modal, ModalBody } from 'reactstrap';
import { CHECK_MARK, DELETE_MARK, Emoji } from '../../../../../assets';
import { ButtonComponent } from '../../../../../components';

const DomainInfoModal = ({ modal, setModal, current_domain }) => {
    const navigate = useNavigate();

    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-lg thank-you-modal"
            style={{ maxWidth: "600px" }}
        >
            {/* <div
                style={{ marginTop: "-55px" }}
                className="d-flex justify-content-center"
            >
                <img src={Emoji} height={80} width={80} alt="" />
            </div> */}
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#000000" }}>
                        {current_domain ? "Current Domain" : "Target Domain"}
                    </p>
                </div>
                <div className="text-start modal-description">
                    {current_domain ? <>
                        <b>{'Understanding Your Current Domain'}</b><br />
                        We’re asking for your current domain to understand the field you are currently working in or have experience with. This helps us assess your existing skills, knowledge, and background, allowing us to create a personalized roadmap tailored to your strengths.
                        <br />
                        <br />
                        <b>{'What is your current domain?'}</b><br />
                        Your current domain refers to the industry or area you’re currently active in. For example, if you’re a software developer, your current domain might be <b>IT programming & development</b> Similarly, if you’re a working in the field of Machine Learning, it could be <b>AI & Machine Learning.</b> This helps us identify where you are starting your journey.

                        <br />
                        <br />
                        <b>{'Why We Need This Information:'}</b><br />
                        <b>1.   Personalized Roadmap:</b> Your journey is unique, and knowing your starting point and destination helps us design a plan just for you.<br />
                        <b>2.	Skill Gap Analysis:</b> By identifying your current and target domains, we can pinpoint the skills and knowledge you need to acquire.<br />
                        <b>3.	Focused Resources:</b> We aim to recommend the best tools, courses, and projects aligned with your goals.<br />
                    </> : <>
                        <b>{'Understanding Your Target Domain'}</b><br />
                        We’re asking for your target domain to know the field or industry you aspire to transition into. By understanding your goals, we can build a clear, actionable roadmap to help you achieve them effectively.
                        <br />
                        <br />
                        <b>{'What is your target domain?'}</b><br />
                        Your target domain is the field you want to work in or gain expertise in. For instance, if you want to specialize in Artificial Intelligence, your target domain would be <b>AI/ML.</b> This allows us to focus on skills and resources most relevant to your ambitions.

                        <br />
                        <br />
                        <b>{'Why We Need This Information:'}</b><br />
                        <b>1.   Personalized Roadmap:</b> Your journey is unique, and knowing your starting point and destination helps us design a plan just for you.<br />
                        <b>2.	Skill Gap Analysis:</b> By identifying your current and target domains, we can pinpoint the skills and knowledge you need to acquire.<br />
                        <b>3.	Focused Resources:</b> We aim to recommend the best tools, courses, and projects aligned with your goals.<br />
                    </>}
                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        className="confirm-btn ms-2"
                        name="OK"
                        onClick={() => setModal(false)}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default DomainInfoModal