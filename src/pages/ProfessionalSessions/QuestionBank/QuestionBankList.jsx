import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteQuestionBankAPI, getQuestionBankAPI, getSingleQuestionBankAPI, setSingleQuestionBankData } from '../../../services/slices/questionBankSlice';
import { ButtonComponent, CardContent, Loader } from '../../../components';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Col, Row } from 'reactstrap';
import moment from 'moment';
import DeleteModal from '../../../components/Modal/DeleteModal';
import { NoFeedback } from '../../../assets';

const QuestionBankList = () => {

    const navigate = useNavigate();
    const [modal, setModal] = useState(false);
    const [id, setID] = useState();
    const [data, setData] = useState();
    const dispatch = useDispatch();

    const { loading, getQuestionBankData } = useSelector((store) => store.questionBank);

    const onClickDelete = () => {
        dispatch(deleteQuestionBankAPI({ id })).then((res) => {
            if (res?.status === 200) {
                setModal(false);
                dispatch(getQuestionBankAPI());
            }
        });
    }

    useEffect(() => {
        dispatch(getQuestionBankAPI());
    }, [])

    return (
        <div>
            {loading && <Loader />}
            {modal && <DeleteModal modal={modal} setModal={setModal} type={"Question Bank"} data={data} onClickDelete={onClickDelete} />}
            <div className="d-flex justify-content-between">
                <h4 className="header-1" id='question_bank_header'>Question Banks</h4>

                <ButtonComponent
                    id='btn_add_question_bank'
                    name="ADD QUESTION BANK"
                    onClick={() => { dispatch(setSingleQuestionBankData()); navigate("/pro/interview/question-bank/add") }}
                />
            </div>

            <div className="list-div">
                {
                    (getQuestionBankData || [])?.map((d, i) => {
                        return (
                            <div key={i} className="mb-4">
                                <CardContent>
                                    <Row>
                                        <Col md="10" className="ps-3">
                                            <h3 className="list-title" id={`question_bank_name_${i}`}>
                                                {d?.name}
                                            </h3>
                                            <p className="city-country-text" id={`question_bank_content_${i}`}>
                                                <span>{d?.description || ""}</span>
                                            </p>

                                        </Col>
                                        <Col md="2" className="pe-3">
                                            <div className="list-btns gap-3">
                                                <ButtonComponent
                                                    id='btn_question_bank_edit'
                                                    type="button"
                                                    name="EDIT"
                                                    size="md"
                                                    variant="outline-primary"
                                                    onClick={() => { dispatch(setSingleQuestionBankData()); navigate("/pro/interview/question-bank/edit/" + d?.id) }}
                                                />

                                                <ButtonComponent
                                                    id='btn_question_bank_delete'
                                                    type="button"
                                                    name="DELETE"
                                                    size="md"
                                                    variant="outline-primary"
                                                    onClick={() => { setData(d?.post_topic); setID(d?.id); setModal(true) }}
                                                />
                                            </div>
                                        </Col>
                                    </Row>
                                </CardContent>
                            </div>
                        );
                    })
                }
            </div>

            {getQuestionBankData?.length === 0 && <div style={{ marginTop: "80px" }} className="d-flex flex-column justify-content-center align-items-center">
                <img alt="" src={NoFeedback} height={230} />
                <h6 className="my-4 no-feedback-text">Question bank not found!</h6>

            </div>}
        </div>
    )
}

export default QuestionBankList