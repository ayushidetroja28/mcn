import React, { useEffect } from 'react'
import { Button, Col, Row, Table } from 'reactstrap'
import date from "../../assets/images/icons/date-start.png";
import { AiFillDollarCircle } from 'react-icons/ai';
import { BADGE1, BADGE2, BADGE3, BADGE4, BADGE5, BADGE6, BADGE7, Dollar } from '../../assets';
import { BADGE1B, BADGE1G, BADGE1S, BADGE2B, BADGE2G, BADGE2S, BADGE3B, BADGE3G, BADGE3S, BADGE4B, BADGE4G, BADGE4S, BADGE5B, BADGE5G, BADGE5S, BADGE6B, BADGE6G, BADGE6S, BADGE7B, BADGE7G, BADGE7S, } from '../../assets/images/badges';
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
import { getLedgerAPI } from '../../services/slices/gamificationSlice';
import { firstCap } from "../../utils/utils";


const Tab2 = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [modal, setModal] = useState(false);

  useEffect(() => {
    dispatch(getLedgerAPI());
  }, [])

  const { getLedgerData, loading } = useSelector((state) => state.gamification)

  const DashboardBox = ({ icon, point, name, box }) => (
    <div className={`${box} ps-3 pe-5 py-4`}>
      <div className='d-flex'>
        <img src={icon} height={42} alt='' />
        {/* <div className='icon text-center my-auto ms-2' >
        </div> */}
        <div className='ms-3'>
          <div className='box-points'>
            {name}
          </div>
          <div className='box-name'>
            {point}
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

  const totalCount = (data) => {
    let count = 0;
    data?.map((item) => count = count + item?.count);
    return count;
  }
  const icon = (index) => {
    return index === "Connections" ? BADGE1 : index === "Interview" ? BADGE2 : index === "Project" ? BADGE3 : index === "Assignment" ? BADGE4 : index === "Survey" ? BADGE5 : index === "Test" ? BADGE6 : BADGE7;
  }

  const ladgerIcon = (type, name) => {
    if (type === "Gold") {
      return name === "Connections" ? BADGE1G : name === "Interview" ? BADGE2G : name === "Project" ? BADGE3G : name === "Assignment" ? BADGE4G : name === "Survey" ? BADGE5G : name === "Test" ? BADGE6G : BADGE7G;
    }
    if (type === "Silver") {
      return name === "Connections" ? BADGE1S : name === "Interview" ? BADGE2S : name === "Project" ? BADGE3S : name === "Assignment" ? BADGE4S : name === "Survey" ? BADGE5S : name === "Test" ? BADGE6S : BADGE7S;
    }
    if (type === "Bronze") {
      return name === "Connections" ? BADGE1B : name === "Interview" ? BADGE2B : name === "Project" ? BADGE3B : name === "Assignment" ? BADGE4B : name === "Survey" ? BADGE5B : name === "Test" ? BADGE6B : BADGE7B;
    }
  }

  return (
    <div>
      {modal && displayModal}
      <Row className='px-5 token-data'>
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
                    Gold
                  </th>
                  <th>
                    Silver
                  </th>
                  <th>
                    Bronze
                  </th>
                </tr>
              </thead>
              <tbody>
                {(getLedgerData?.ledger || [])?.map((item, index) => <>
                  <tr>
                    <th scope="row">
                      <div className="token-card-div">
                        <div className="int-top-div">
                          <h2>{firstCap(item?.description || "-")}</h2>
                        </div>
                        <p className="subtext mb-0">
                          <img src={date} />
                          &nbsp;
                          {moment(item?.earned_on).format("DD MMM YYYY, hh:mm a")}
                        </p>

                      </div>
                    </th>
                    <td className='credit h-100'>
                      {(item?.badge_name === "Gold" || item?.badge_name === "Gold - R") ? <div className='h-100'>
                        <img src={ladgerIcon("Gold", item?.name)} width={48} />
                      </div> : "-"}
                    </td>
                    <td className='debit'>
                      {(item?.badge_name === "Silver" || item?.badge_name === "Silver - R") ? <div className='h-100'>
                        <img src={ladgerIcon("Silver", item?.name)} width={48} />
                      </div> : "-"}
                    </td>
                    <td>
                      {(item?.badge_name === "Bronze" || item?.badge_name === "Bronze - R") ? <div className='h-100'>
                        <img src={ladgerIcon("Bronze", item?.name)} width={48} />
                      </div> : "-"}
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
              {(getLedgerData?.meta?.map((item, index) => <div className='mt-3'>
                <DashboardBox icon={icon(item?.badge_name)} point={totalCount(item?.data)} name={item?.badge_name || "Badge"} box="received" />
              </div>))}
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default Tab2