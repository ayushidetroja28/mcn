import React, { useState } from 'react'
import { Col, Input, Modal, ModalBody, Row } from 'reactstrap';
import { ButtonComponent } from '../../../components';

const SwotDataModal = ({ modal, setModal, data, swotData, setSwotData, currentIndex, subIndex }) => {
  const [url, setUrl] = useState(swotData?.[currentIndex]?.data?.[subIndex] || "");

  const onClickAdd = () => {
    if (subIndex !== null) {
      let a = [...swotData];
      a[currentIndex].data[subIndex] = url;
      setSwotData(a);
    } else {
      let a = [...swotData];
      a[currentIndex].data.push(url);
      setSwotData(a);
    }
    setModal(!modal);
  }

  return (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered modal-md timing-modal"
    >
      <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
        {/* <div
                  className="d-flex justify-content-center emogi-m"
              >
                  <img src={Emoji} height={80} width={80} alt="" />
              </div> */}
        <div className="modal-name my-3 text-start">
          Add {data}
        </div>
        <div className="text-start modal-description">
          <Row>
            <Col md="8">
              <div className='label'>{data}</div>
              <Input
                control="input"
                type="text"
                label={data}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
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
            disabled={!url}
            className="confirm-btn ms-2"
            name={subIndex !== null ? "EDIT" : "ADD"}
            onClick={() => onClickAdd()}
          />

        </div>

      </ModalBody>
    </Modal>
  )
}

export default SwotDataModal