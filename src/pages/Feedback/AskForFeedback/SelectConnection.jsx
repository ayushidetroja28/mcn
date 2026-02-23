import React, { useEffect, useState } from "react";
import { Col, Modal, ModalBody, Row } from "reactstrap";
import {
  AskFeedbackGirl,
  Avatar,
  CloseIcon,
  Emoji,
  NoFeedback,
  Search,
  ThumbsUp,
} from "../../../assets";
import ButtonComponent from "../../../components/Button/Button";
import {
  getReceivedConnection,
  inviteConnectionApi,
  searchConnectionApi,
} from "../../../services/slices/connectionSlice";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { dummyImage, firstCap } from "../../../utils/utils";
import "./AskFeedback.scss";
import {
  ButtonPrimary,
  ButtonSecondary,
} from "../../../components/Buttons/Buttons";
import rightArrow from "../../../assets/images/survey/right-arrow.png";
import * as Icon from "react-feather";
import { relationListApi } from "../../../services/slices/feedbackSlice";
import Select from "react-select";

const SelectConnection = ({
  isBack,
  setStep,
  template_name,
  setRecipients,
  userIds,
  sendRequest,
  skillName,
  skillID,
  survey_id,
}) => {
  const [displaySModal, setDisplaySModal] = useState(false);
  const [modal, setModal] = useState(false);
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");
  const [mainData, setMainData] = useState([]);
  const [connection, setConnection] = useState([]);
  const [relation, setRelation] = useState("");
  const [data, setData] = useState([]);

  const dispatch = useDispatch();
  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }
  const { survey_name, survey_description } = useSelector((state) => state.survey);

  const { receivedConnection, loading } = useSelector(
    (state) => state?.connection
  );

  useEffect(() => {
    dispatch(relationListApi());
  }, [])

  const { relationListData } = useSelector((state) => state?.feedback);

  useEffect(() => {
    let d = [];
    d.push({ value: "", label: "Select Relation", isdisabled: true, ishidden: true });
    relationListData.map((item) => d.push({ value: item, label: firstCap(item) },))
    setData(d);
  }, [relationListData])

  useEffect(() => {
    dispatch(getReceivedConnection());
  }, []);

  useEffect(() => {
    if (receivedConnection?.length > 0) {
      let a = [];
      receivedConnection.map((item) => a.push(item));
      setConnection(a);
      setMainData(a);
    }
  }, [receivedConnection]);

  const filteredNames = (s) =>
    mainData.filter((name) => {
      const first_name = name?.first_name.toLowerCase();
      const last_name = name?.last_name.toLowerCase();
      const lowerCaseSearchTerm = s.toLowerCase();
      return (
        first_name.startsWith(lowerCaseSearchTerm) ||
        last_name.startsWith(lowerCaseSearchTerm)
      );
    });

  useEffect(() => {
    if (search?.length > 0) {
      setConnection(filteredNames(search));
      // const foundPerson = connection.find(person => person.first_name.startWith(search) || person.last_namestartWith(search));
    } else {
      setConnection(mainData);
    }
  }, [search]);

  const onClickInvite = () => {
    let tmp = { send_to: email }
    if (template_name === "survey") {
      tmp.survey_id = survey_id;
      tmp.survey_name = survey_name;
      tmp.survey_description = survey_description;
      tmp.invitation_for = "survey";
      tmp.subject = `${firstCap(localStorage.getItem("user_name"))} has requested for your valuable inputs for ${survey_name}`;
    } else if (template_name === "feedback") {
      tmp.invitation_for = "feedback";
      tmp.connection_reason = relation;
      tmp.skills = skillName;
      tmp.requested_skill_id = JSON.stringify(skillID);
      tmp.subject = `${firstCap(localStorage.getItem("user_name"))} has requested for your valuable feedback`;
    } else if (template_name === "recommendation") {
      tmp.invitation_for = "recommendation";
      tmp.connection_reason = relation;
      tmp.subject = `${firstCap(localStorage.getItem("user_name"))} has requested for your valuable recommendation`;
    }
    dispatch(inviteConnectionApi(tmp)).then((res) => {
      if (res?.data?.statusCode === 200) {
        setDisplaySModal(false);
        setModal(true);
      }
    });
  };

  const invite = (
    <Modal
      isOpen={displaySModal}
      toggle={() => {
        setDisplaySModal(!displaySModal);
      }}
      className="modal-dialog-centered modal-md"
    >
      <ModalBody className="p-0 invite-modal">
        <div className="d-flex justify-content-between px-3 pt-4">
          <div className="modal-name">Invite</div>
          <img
            className="cursor-pointer"
            src={CloseIcon}
            height={24}
            width={24}
            alt=""
            onClick={() => {
              setDisplaySModal(false);
              setEmail("");
            }}
          />
        </div>


        <hr className="my-3" />
        <div className="px-3 pb-4">
          <div>
            <div className="email-label">Email</div>
            <div className="email p-2">
              <input
                placeholder="Email"
                type="email"
                className="ms-2 select-connection-email-invite-input"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
        </div>

        {(template_name === "recommendation" || template_name === "feedback") && <div className='relation-select select-relation px-3' style={{ width: "auto" }}>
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
        </div>}

        <hr className="my-3" />
        <div className="m-3 d-flex justify-content-end">
          <div className="send-invite-btn">
            <ButtonComponent
              onClick={() => {
                onClickInvite();
              }}
              className={isValidEmail(email) ? "enable" : "disable"}
              disabled={template_name === "recommendation" || template_name === "feedback" ? (!isValidEmail(email) || !relation) : !isValidEmail(email)}
              name="SEND INVITE"
            />
          </div>
        </div>
      </ModalBody>
    </Modal>
  );

  const inviteDone = (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered invite-done-modal"
    >
      <ModalBody className="pb-3 px-sm-3 ">
        <div className="d-flex justify-content-center emogi-m">
          <img src={Emoji} height={80} width={80} alt="" />
        </div>
        <div className="invite-text mt-5 mb-3 text-center">
          Invitation Sent Successfully
        </div>
        <div className="d-flex justify-content-center align-items-center">
          <div className="text-center invite-description">
            An invitation has been sent to {email}
          </div>
        </div>

        <div className="my-3 d-flex justify-content-center align-items-center">
          <ButtonComponent
            className="button-hurray"
            color="primary"
            onClick={() => setModal(false)}
            name="HURRAY!"
          />
        </div>
      </ModalBody>
    </Modal>
  );
  return (
    <div>
      {displaySModal && invite}
      {modal && inviteDone}
      <div className="search p-2 d-flex justify-content-between">
        <div>
          <img className="my-auto" alt="" src={Search} height={16} />
          <input
            value={search}
            placeholder="Search by Name"
            className="ms-2"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {search.length > 0 && (
          <img
            className="my-auto"
            alt=""
            src={CloseIcon}
            height={16}
            onClick={() => setSearch("")}
          />
        )}
      </div>

      <Row className="py-1 select-connection-cards-wrapper">
        {connection?.map((item, index) => (
          <Col key={index} md="3" className="mt-3">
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
                  <span className="designation text-center">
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
                  // pressed={userIds.includes(item.user_id)}
                  onClick={() => {
                    // setRecipient(item?.email);
                    // setRequestName(
                    //   (item?.first_name || "-") + " " + item?.last_name
                    // );
                    // setRequestID(item?.user_id);
                    // setStep(3);
                    setRecipients(item);
                  }}
                  className={`view-feedback w-100 ${userIds?.includes(item?.user_id)
                    ? "select-connection-button-pressed"
                    : ""
                    }`}
                  color="primary"
                  name={
                    userIds?.includes(item?.user_id)
                      ? "SELECTED"
                      : "SELECT CONNECTION"
                  }
                />
              </div>
            </div>
          </Col>
        ))}

        {/* {connection?.length === 0 && (
         
        )} */}
        {connection?.length === 0 && (
          <div className="invite my-4">
            <div>
              <img className="m-4" src={NoFeedback} height={130} />
            </div>
            Not the {search || "user"} you are looking for?{" "}
            <span
              className="text cursor-pointer"
              onClick={() => setDisplaySModal(true)}
            >
              Invite {search}
            </span>
          </div>
        )}
      </Row>

      <Row className="py-3 select-connection-send-request-wrapper">
        <div className="d-flex w-50 gap-2">
          {isBack && (
            <ButtonComponent
              name="BACK"
              onClick={() => setStep("1")}
              variant="outline-primary"
              iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
            />
          )}

          <ButtonSecondary
            disabled={(connection?.length == 0 || userIds?.length == 0)}
            frontImage={rightArrow}
            title={sendRequest ? "send request" : "next"}
            backgroundColor="blue-blue"
            onClick={() => {
              if (sendRequest) {
                sendRequest();
              }
              setStep(3);
            }}
          />
        </div>
      </Row>

      <div className="ask-feedback-bottom-connection">
        <div className="fixed-bottom">
          <div className="position-relative">
            <div className="d-flex justify-content-end">
              <img className="me-3" src={AskFeedbackGirl} height={90} alt="" />
            </div>
            <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
              <div className="rounded-2 shadow-sm bg-white d-flex flex-column">
                <img className="mt-2" src={ThumbsUp} height={20} alt="" />
                <div className="px-2 pb-4 pt-2 text-center">
                  Select one Connection on who you want to get feedback.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectConnection;
