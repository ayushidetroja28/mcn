import React, { useEffect, useState } from 'react';
import { FaCheckCircle } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Col, Modal, ModalBody, Nav, NavItem, NavLink, Row, Table } from 'reactstrap';
import { BADGE1, BADGE2, BADGE3, BADGE4, BADGE5, BADGE6, BADGE7 } from '../../assets';
import ButtonComponent from '../../components/Button';
import { getTokenTransactionsApi, getTransactionHistoryApi } from '../../services/slices/tokenSlice';
import Tab1 from './Tab1';
import Tab2 from './Tab2';


const Badge = () => {

  const [active, setActive] = useState("1");

  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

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
          <h4 className="header-2">Spend Badge</h4>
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

      <div className='d-flex justify-content-center align-items-center'>
        <Nav className="mb-0 cursor-pointer feedback-nav">
          <NavItem>
            <NavLink
              active={active === "1"}
              onClick={() => {
                toggle("1");
              }}
              className={`py-3 ${active === "1" ? "text-primary feedback-nav-active" : "text-secondary"
                }`}
            >
              <span className="ms-2">How to Earn Badges?</span>
            </NavLink>
          </NavItem>

          <NavItem className="ms-3">
            <NavLink
              active={active === "2"}
              onClick={() => {
                toggle("2");
              }}
              className={`py-3 ${active === "2" ? "text-primary feedback-nav-active" : "text-secondary"
                }`}
            >
              <span className="ms-2">Earned Badges</span>
            </NavLink>
          </NavItem>
        </Nav>
      </div>
      <div className="low-hr" />
      <div className='mt-1'>
        {active === "1" ?
          <Tab1 />
          :
          <Tab2 />
        }
      </div>

    </div>
  )
}

export default Badge