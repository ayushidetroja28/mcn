import React, { useState } from 'react'
import { Col, Input, Modal, ModalBody, Row } from 'reactstrap';
import { ButtonComponent } from '../../../components';

const ImprovementModal = ({ modal, setModal, data, improvementData, setImprovementData, currentIndex }) => {
  const [question, setQuestion] = useState(improvementData?.[currentIndex]?.question || "");
  const [improvement, setImprovement] = useState(improvementData?.[currentIndex]?.improvement || "");

  const onClickAdd = () => {
    if (currentIndex !== null) {
      let a = [...improvementData];
      a[currentIndex] = { 'question': question, 'improvement': improvement };
      setImprovementData(a);
    } else {
      let a = [...improvementData];
      a.push({ 'question': question, 'improvement': improvement });
      setImprovementData(a);
    }
    setModal(!modal);
  }

  return (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered modal-md timing-modal improvement-data"
    >
      <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
        <div className="modal-name my-3 text-start">
          <h6 className='header-5'>{currentIndex !== null ? "EDIT IMPROVEMENT" : "ADD IMPROVEMENT"}</h6>
        </div>
        <div className="text-start modal-description">
          <Row>
            <Col md="12">
              <div className='label'>Question</div>
              <Input
                style={{ fontSize: "12px" }}
                control="input"
                type="textarea"
                label={'Question'}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </Col>
            <Col md="12" className='mt-3'>
              <div className='label'>Improvement</div>
              <Input
                style={{ fontSize: "12px" }}
                control="input"
                type="textarea"
                label={'Improvement'}
                value={improvement}
                onChange={(e) => setImprovement(e.target.value)}
              />
            </Col>
          </Row>
        </div>

        <div className="mt-4 d-flex justify-content-end align-items-end">
          <ButtonComponent
            className="cancel-btn"
            name="CANCEL"
            color="white"
            variant="outline-primary"
            onClick={() => setModal(false)}
          />
          <ButtonComponent
            disabled={!question || !improvement}
            className="confirm-btn ms-2"
            name={currentIndex !== null ? "EDIT" : "ADD"}
            onClick={() => onClickAdd()}
          />

        </div>

      </ModalBody>
    </Modal>
  )
}

export default ImprovementModal