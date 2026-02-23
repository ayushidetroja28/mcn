import React, { useEffect } from 'react'
import { Button, Col, Row, Table } from 'reactstrap'
import date from "../../assets/images/icons/date-start.png";
import { AiFillDollarCircle } from 'react-icons/ai';
import { Dollar } from '../../assets';
import { useDispatch } from 'react-redux';
import { getTokenTransactionsApi, getTransactionHistoryApi } from '../../services/slices/tokenSlice';
import { useSelector } from 'react-redux';
import moment from 'moment/moment';
import { Modal, ModalBody } from 'reactstrap';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ButtonComponent from '../../components/Button';
import { FaCheckCircle } from "react-icons/fa";
import { Field } from 'formik';


const Token = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [modal, setModal] = useState(false);

  useEffect(() => {
    dispatch(getTransactionHistoryApi())
    dispatch(getTokenTransactionsApi())
  }, [])

  const { getTransactionHistoryData, getTokenTransactionsData } = useSelector((state) => state.token)

  const DashboardBox = ({ icon, point, name, box }) => (
    <div className={`${box} ps-3 pe-5 py-4`}>
      <div className='d-flex'>
        <div className='icon text-center my-auto ms-2' >
          <img src={icon} height={15} alt='' />
        </div>
        <div className='ms-3'>
          <div className='box-points'>
            {point}
          </div>
          <div className='box-name'>
            {name}
          </div>
        </div>
      </div>
    </div>
  );

  const [path, setPath] = useState("");

  const rolesList = [
    {
      name: "Schedule session with Coach",
      value: "/coach/overview",
    },
    {
      name: "Schedule session with Mentor",
      value: "/mentor/overview",
    },
    {
      name: "Schedule Interview",
      value: "/interview/overview",
    },
    {
      name: "Take Test",
      value: "/test",
    },
  ];

  const displayModal = (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered modal-md"
    >
      <ModalBody className="pb-3 px-sm-3 rec-congo-modal">

        <div className="px-3 d-flex justify-content-between">
          <h4 className="header-2">Spend Token</h4>
        </div>
        <hr />
        <div className="d-flex justify-content-center align-items-center">
          <Row>
            {rolesList.map((d, i) => {
              return (
                <div className="profile-text-icon mt-2" key={i}>
                  <label className={`px-5 ${d.value === path && "select-lebel"}}`}>
                    <input type="radio" name="role" value={d.value} onChange={(e) => setPath(e.target.value)} />
                    {d.value === path && (
                      <FaCheckCircle className="radio-check" />
                    )}
                    {d.name}
                  </label>
                </div>
              );
            })}

          </Row>

        </div>

        <div className="my-3 d-flex justify-content-center align-items-center">
          <ButtonComponent
            className="button-hurray"
            name="DONE"
            onClick={() => { navigate(path) }}
          />
        </div>

      </ModalBody>
    </Modal>
  )


  return (
    <div>
      {modal && displayModal}
      <Row className=''>
        <Col md="9">
          <div className="pb-3 px-3 d-flex justify-content-between">
            <h4 className="header-2">Ledger</h4>
          </div>
          <div className='chart-bg token'>
            <Table
            >
              <thead>
                <tr className='header'>
                  <th>
                    Particulars
                  </th>
                  <th>
                    Credit
                  </th>
                  <th>
                    Debit
                  </th>
                  <th>
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody>
                {(getTransactionHistoryData || [])?.map((item, index) => <>
                  <tr>
                    <th scope="row">
                      <div className="token-card-div">
                        <div className="int-top-div">
                          <h2>{item?.particular}</h2>
                        </div>
                        <p className="subtext mb-0">
                          <img src={date} />
                          &nbsp;
                          {moment.utc(item?.transaction_date).local().format("DD MMM YYYY hh:mm a")}
                        </p>

                      </div>
                    </th>
                    <td className='credit h-100'>
                      <div className='h-100'>
                        <div>{item?.is_credit === 1 ? `+${item?.transaction_amount}` : "-"}
                        </div>
                      </div>
                    </td>
                    <td className='debit'>
                      {item?.is_debit === 1 ? `-${item?.transaction_amount}` : "-"}

                    </td>
                    <td>
                      <div className="coins">
                        <AiFillDollarCircle /> {item?.balance_amount || 0}
                      </div>
                    </td>
                  </tr>
                </>)}
              </tbody>
            </Table>
          </div>
        </Col>
        <Col md="3">
          <div className=''>
            <div className="pb-3 px-3 d-flex justify-content-between">
              <h4 className="header-2">Balance Info</h4>
            </div>
            <div className='token over-view'>
              <DashboardBox icon={Dollar} point={getTokenTransactionsData?.tokens_remaining || 0} name="Available Balance" box="avg-feedback" />
              <div className='mt-3'>
                <DashboardBox icon={Dollar} point={getTokenTransactionsData?.total_credited_tokens || 0} name="Total Credited" box="received" />
              </div>
              <div className='mt-3'>
                <DashboardBox icon={Dollar} point={getTokenTransactionsData?.total_debited_tokens || 0} name="Total Debited" box="given" />
              </div>
              <div className='mt-3'>
                <Button color='primary' onClick={() => setModal(true)} className='w-100'> SPEND TOKENS</Button>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default Token