import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { Modal, ModalBody } from 'reactstrap';
import checkIcon from "../../../assets/images/survey/check-copy-6@3x.png";
import starImage from "../../../assets/images/survey/star-image.png";
import whiteStarImage from "../../../assets/images/survey/star.png";
import ButtonComponent from '../../../components/Button/Button';
import { submitGeneralFeedbackAPI } from '../../../services/slices/mockAISlice';

const ReviewModal = ({ modal, setModal, goToNextActivity }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [rating, setRating] = useState();
    const [textResponse, setTextResponse] = useState();



    const onClickSubmit = () => {
        dispatch(submitGeneralFeedbackAPI({
            "email": localStorage.getItem('email'),
            "feedback_for": "Mock Interview",
            "rating": Number(rating) + 1,
            "feedback_description": textResponse
        })).then((res) => {
            if (res?.data?.statusCode === 200) {
                goToNextActivity();
            }
        })
    }

    console.log("------rating------", rating);

    return (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "800px" }}
        >
            {/* <div
                style={{ marginTop: "-55px" }}
                className="d-flex justify-content-center"
            >
                <img src={Emoji} height={80} width={80} alt="" />
            </div> */}
            {/* <ModalHeader>
            </ModalHeader> */}
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold" }}>
                        Review and Rating
                    </p>
                </div>
                <div className='d-flex justify-content-start align-items-start text-start'>
                    <div className="take-feedback-last-question-wrapper">
                        <h1 className="text-2a take-feedback-training-question-text">
                            {'Rate your overall experience of the course'}
                        </h1>
                        <div
                            className={`image-answer-block-container `}
                        >
                            {[
                                {
                                    image: rating >= 0 ? starImage : whiteStarImage,
                                    text: "One",
                                },
                                {
                                    image: rating >= 1 ? starImage : whiteStarImage,
                                    text: "Two",
                                },
                                {
                                    image: rating >= 2 ? starImage : whiteStarImage,
                                    text: "three",
                                },
                                {
                                    image: rating >= 3 ? starImage : whiteStarImage,
                                    text: "four",
                                },
                                {
                                    image: rating >= 4 ? starImage : whiteStarImage,
                                    text: "five",
                                },
                            ].map((block, index) => {
                                return (
                                    <div
                                        className={`image-answer-block-wrapper ${rating === index ? "selected" : ""
                                            }`}
                                        onClick={() => setRating(index)}
                                        key={index}
                                    >
                                        {/* {rating === index && (
                                            <img
                                                className="image-answer-block-check-image"
                                                src={checkIcon}
                                                alt="check"
                                            />
                                        )} */}
                                        <img
                                            className="image-answer-block-image"
                                            src={block.image}
                                            alt="block"
                                        />
                                        <h1 className="text-tiny-bold">{block.text}</h1>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="take-feedback-input-container">
                            <h1 className="text-3">Other Feedback</h1>
                            <textarea
                                value={textResponse}
                                className={`input-answer-textfield text-2b ${textResponse ? "response" : ""}`}
                                cols={70}
                                rows={5}
                                placeholder="Your Answer..."
                                onChange={(e) => setTextResponse(e.target.value)}
                            ></textarea>
                        </div>

                    </div>


                </div>

                <div className="mt-4 d-flex justify-content-center align-items-center">
                    <ButtonComponent
                        disabled={!textResponse || !rating}
                        className="confirm-btn ms-2"
                        name="SUBMIT"
                        onClick={() => onClickSubmit()}
                    />
                </div>

            </ModalBody >
        </Modal >
    )
}

export default ReviewModal