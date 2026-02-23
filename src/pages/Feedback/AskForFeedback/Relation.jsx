import React, { useEffect, useState } from 'react';
import * as Icon from "react-feather";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import Select from "react-select";
import { Modal, ModalBody } from 'reactstrap';
import { AskFeedbackGirl, Emoji, ThumbsUp } from '../../../assets';
import ButtonComponent from '../../../components/Button/Button';
import Loader from '../../../components/Loader/Loader';
import { relationListApi } from '../../../services/slices/feedbackSlice';
import { firstCap } from '../../../utils/utils';

const Relation = ({ setRelation, relation, modal, setModal, saveFeedback, setStep }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [data, setData] = useState([]);

  useEffect(() => {
    dispatch(relationListApi());
  }, [])

  const { relationListData, loading } = useSelector((state) => state?.feedback);

  useEffect(() => {
    let d = [];
    d.push({ value: "", label: "Select Relation", isdisabled: true, ishidden: true });
    relationListData.map((item) => d.push({ value: item, label: firstCap(item) },))
    setData(d);
  }, [relationListData])

  const requestDone = (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered invite-done-modal"
    >
      <ModalBody className="pb-3 px-sm-3 ">
        <div
          className="d-flex justify-content-center emogi-m"
        >
          <img src={Emoji} height={80} width={80} alt="" />
        </div>
        <div className="invite-text my-5  text-center">
          Feedback Request sent successfully
        </div>


        <div className="my-3 d-flex justify-content-center align-items-center">
          <ButtonComponent
            className="button-hurray" color="primary" onClick={() => { setModal(false); navigate("/feedback/your") }}
            name="HURRAY!"
          />
        </div>

      </ModalBody>
    </Modal>
  )

  return (
    <div className='my-3 '>
      {modal && requestDone}
      {loading && <Loader />}
      <div className='relation-select select-relation'>
        <div className='label'>Select Relation</div>
        <Select
          isOptionDisabled={(e) => e.isdisabled}
          className="React mt-1"
          classNamePrefix="select"
          defaultValue={data[0]}
          options={data}
          // value={{ value: relation, label: relation }}
          // value={{ value: questi/onType, label: questionLabel }}
          onChange={(e) => {
            setRelation(e.value);
          }}
        />
      </div>

      <div className="survey-bottom">
        <div className="fixed-bottom">
          <div className="py-3 px-5">
            <hr className="w-100 my-4" />
            <div className="d-flex justify-content-start gap-2 send-request-btn">
              <ButtonComponent
                name="BACK"
                onClick={() => setStep("2")}
                variant="outline-primary"
                iconBack={
                  <Icon.ArrowLeft
                    className="ficon me-2"
                    size={16}
                  />
                }
              />
              <ButtonComponent
                className={`rounded-1 px-3 py-2 ${relation ? "enable" : "disable"
                  }`}
                disabled={!relation}
                onClick={() => saveFeedback()}
                name={!relation ? "NEXT" : "SEND REQUEST"}
                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="ask-feedback-bottom-relation">
        <div className="fixed-bottom">
          <div className='position-relative'>
            <div className='d-flex justify-content-end'>
              <img className="me-3" src={AskFeedbackGirl} height={90} alt="" />
            </div>
            <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
              <div className="rounded-2 shadow-sm bg-white d-flex flex-column">
                <img className="mt-2" src={ThumbsUp} height={20} alt="" />
                <div className="px-2 pb-4 pt-2 text-center">
                  Select relation with your feedback giver
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Relation