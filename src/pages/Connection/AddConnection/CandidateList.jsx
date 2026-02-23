import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Col, Modal, ModalBody, Row } from "reactstrap";
import { Avatar, Level } from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import Loader from "../../../components/Loader/Loader";
import {
  sendConnectionReq,
  getAllUserListApi,
} from "../../../services/slices/connectionSlice";
import { dummyImage, firstCap } from "../../../utils/utils";
import _ from "lodash";
import CustomPagination from "../../../components/Table/CustomTable";

const CandidateList = (props) => {
  const dispatch = useDispatch();
  // const [modal, setModal] = useState(props.setOpenModal);
  const [id, setId] = useState([]);
  const [selected, setSelected] = useState([]);
  const [perPage, setPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

  const { getAllUserListData, getAllUserListDataPagination, loading } = useSelector(
    (state) => state?.connection
  );

  const handleInsertUser = (item) => {
    let tmp = JSON.parse(JSON.stringify(id));
    let pointer = false;
    tmp.forEach((data) => {
      if (data.user_name === item.user_name) {
        pointer = true;
      }
    });
    if (pointer) {
      tmp = tmp.filter((data) => data.user_name !== item.user_name);
    } else {
      tmp.push(item);
    }
    let res = _.uniqBy(tmp, "user_name");
    setId(res);
  };

  useEffect(() => {
    props.setOpenModal(props.openModal);
  }, [props.openModal]);

  useEffect(() => {
    dispatch(getAllUserListApi({ page: currentPage, count: perPage, search: props.search }));
  }, []);

  useEffect(() => {
    setTimeout(() => {
      dispatch(getAllUserListApi({ page: 1, count: perPage, search: props.search }));
    }, 1000);

  }, [props.search]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    dispatch(getAllUserListApi({ page: pageNumber, count: perPage, search: props.search }))
  };

  const requestToConnect = (id) => {
    props.setOpenModal(false);
    let payload = [];
    id?.map((item) => {
      payload.push({
        username: item?.user_name,
      })
    })
    dispatch(sendConnectionReq({
      "connections_list": payload
    })).then(
      (res) => {
        if (res?.data?.statusCode === 200) {
          dispatch(getAllUserListApi({ page: currentPage, count: perPage, search: props.search }))
          setId([]);
        }
      }
    );
  };

  useEffect(() => {
    if (id.length) {
      props.setActive(true);
    } else {
      props.setActive(false);
    }
  }, [id]);

  const confirmation = (
    <Modal
      isOpen={props.openModal}
      toggle={() => {
        props.setOpenModal(!props.openModal);
      }}
      className="modal-dialog-centered modal-md confirmation-modal"
    >
      <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
        {/* <div
                    className="d-flex justify-content-center emogi-m"
                >
                    <img src={Emoji} height={80} width={80} alt="" />
                </div> */}
        <div className="modal-name my-3 text-start">Confirmation</div>
        <div className="text-start modal-description">
          Are you sure you want send connection request to selected users?
        </div>

        <div className="mt-4 d-flex justify-content-end align-items-end">
          <ButtonComponent
            className="cancel-btn"
            name="CANCEL"
            color="white"
            variant="outline-primary"
            onClick={() => props.setOpenModal(false)}
          />
          <ButtonComponent
            className="confirm-btn ms-2"
            name="CONFIRM"
            onClick={() => requestToConnect(id)}
          />
        </div>
      </ModalBody>
    </Modal>
  );

  return (
    <div>
      {loading && <Loader />}
      {props.openModal && confirmation}
      <div>
        <Row className="pb-3 px-3 match-height candidate-list-wrapper-container">
          {(getAllUserListData || []).map((item, index) => (
            <Col key={index} md="3" className="mt-4 cursor-pointer">
              <div className="bg-white rounded-2 shadow-sm select-connection">
                <div className="p-3">
                  <div className="d-flex flex-column justify-content-center align-items-center">
                    {item?.profile_photo ? <img
                      alt=""
                      className="rounded-5 border border-1 my-2"
                      src={item?.profile_photo || Avatar}
                      height="54"
                      width="54"
                    /> : dummyImage(item?.first_name, item?.last_name, item?.user_name, "54px")}
                    <span className="name single-line-css">
                      {item?.first_name ? firstCap(item?.first_name + " " + item?.last_name) : firstCap(item?.user_name)}
                    </span>
                    {/* <span className="name2 single-line-css">
                      {(item?.user_name)}
                    </span> */}
                    <span className="designation text-center single-line-css">
                      {item?.current_designation || "UI Designer"}
                    </span>
                  </div>
                </div>

                <div className="d-flex justify-content-around text-center px-4 py-2">
                  <div className="profile-score p-2 ">
                    <div className="score">{item?.profile_score || 0}</div>
                    <div className="text">Profile Score</div>
                  </div>
                  <div className="level p-2">
                    <div className="score">1</div>
                    <div className="text">Level</div>
                  </div>
                </div>

                <div className="p-3 d-flex justify-content-center align-items-center">
                  <ButtonComponent
                    className={`view-feedback w-100 ${selected?.includes(item?.user_name)
                      ? "select-connection-button-pressed"
                      : ""
                      }`}
                    color="primary"
                    name={selected.includes(item?.user_name) ? "SELECTED" : "REQUEST TO CONNECT"}
                    onClick={() => {
                      //   setId(item);
                      //   setModal(true);
                      let tmp = JSON.parse(JSON.stringify(selected));
                      if (selected.includes(item.user_name)) {
                        tmp = tmp.filter((data) => data !== item.user_name);
                      } else {
                        tmp.push(item.user_name);
                      }
                      setSelected(tmp);
                      handleInsertUser(item);
                    }}
                  />
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>

      <div>
        <CustomPagination
          totalCount={getAllUserListDataPagination?.total_records || 0}
          pageNumber={currentPage}
          perPage={perPage}
          handlePageChange={handlePageChange}
        />

      </div>
    </div>
  );
};

export default CandidateList;
