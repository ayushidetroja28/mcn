import React, { useEffect, useState } from "react";
import Breadcrumbs from "../../../components/Breadcrumbs";
import CandidateList from "./CandidateList";
import "./AddConnection.scss";
import * as Icon from "react-feather";
import { Modal, ModalBody } from "reactstrap";
import { CloseIcon, Emoji } from "../../../assets";
import { useDispatch } from "react-redux";
import { relationListApi } from "../../../services/slices/feedbackSlice";
import { useSelector } from "react-redux";
import { ButtonComponent } from "../../../components";
import { inviteConnectionApi } from "../../../services/slices/connectionSlice";
import { firstCap } from "../../../utils/utils";
import Select from "react-select";
import PhoneInput from "react-phone-input-2";
import { AiFillCloseCircle } from "react-icons/ai";


const AddConnection = () => {
  const [openModal, setOpenModal] = useState(false);
  const [active, setActive] = useState(false);
  const [displaySModal, setDisplaySModal] = useState(false);
  const [modal, setModal] = useState(false);
  const [email, setEmail] = useState("");
  const [skill, setSkill] = useState("");
  const [skills, setSkills] = useState([]);
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [phone_number, setPhone] = useState("");
  const [ambition, setAmbition] = useState("");
  const [relation, setRelation] = useState("");
  const [search, setSearch] = useState("");

  const [data, setData] = useState([]);

  const dispatch = useDispatch();
  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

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

  const onClickInvite = () => {
    let tmp = {
      "email": email,
      "first_name": first_name,
      "last_name": last_name,
      "phone_number": phone_number,
      "invitation_for": "connections_request",
      "mission": ambition,
      "skills": skills
    }
    // tmp.template_name = "connections";
    tmp.subject = `${firstCap(localStorage.getItem("user_name"))} has requested for connection`;
    dispatch(inviteConnectionApi(tmp)).then((res) => {
      if (res?.data?.statusCode === 200) {
        setDisplaySModal(false);
        setModal(true);
      }
    });
  };

  const removeSkill = (e, index) => {
    let a = [...skills];
    a.splice(index, 1);
    setSkills(a);
  }

  const invite = (
    <Modal
      isOpen={displaySModal}
      toggle={() => {
        setDisplaySModal(!displaySModal);
      }}
      className="modal-dialog-centered modal-lg"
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
        <div className="px-3 pb-4 d-flex feedback">
          <div>
            <div className="email-label">First name</div>
            <div className="email p-2">
              <input
                id='first_name'
                value={first_name}
                placeholder="First name"
                type="text"
                className="ms-2 select-connection-email-invite-input"
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
          </div>
          <div className="ms-2">
            <div className="email-label">Last name</div>
            <div className="email p-2">
              <input
                id='last_name'
                value={last_name}
                placeholder="Last name"
                type="text"
                className="ms-2 select-connection-email-invite-input"
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="px-3 pb-4">
          <div className="d-flex">
            <div>
              <div className="email-label">Email</div>
              <div className="email p-2">
                <input
                  id='email'
                  value={email}
                  placeholder="Email"
                  type="email"
                  className="ms-2 select-connection-email-invite-input"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="ms-2">
              <div className="email-label">Phone number</div>
              <PhoneInput
                id='number'
                country={localStorage.getItem("country_code")}
                className="marginBottom select-connection-email-invite-input"
                value={phone_number}
                onChange={(e) => setPhone("+" + e)}
              />
            </div>

          </div>
        </div>

        <div className="px-3 pb-4 d-flex">
          <div>
            <div className="email-label">Ambition</div>
            <div className="email p-2">
              <input
                id='ambition'
                value={ambition}
                placeholder="Ambition"
                type="text"
                className="ms-2 select-connection-email-invite-input"
                onChange={(e) => setAmbition(e.target.value)}
              />
            </div>
          </div>
          <div className="ms-2">
            <div className="email-label">Skill</div>
            <div className="d-flex">
              <div className="email p-2 me-2">
                <input
                  style={{ width: "260px" }}
                  id='skill'
                  placeholder="Skill"
                  type="text"
                  value={skill}
                  className="ms-2"
                  onChange={(e) => setSkill(e.target.value)}
                />
              </div>
              <ButtonComponent
                onClick={() => {
                  let a = [...skills];
                  a.push({ "name": skill });
                  setSkills(a);
                  setSkill("");
                }}
                disabled={!skill}
                name="Add Skill"
              />

            </div>
          </div>
        </div>

        <div className="px-3 pb-4 d-flex">
          {(skills || []).map((e, index) => {
            return (
              <div className="skill-name edit-skill-name d-flex justify-content-between" key={index}>
                <div id={`profile_techskill_name_${index}`} className="my-auto">
                  {e.name}
                </div>
                <span className="my-auto">
                  <AiFillCloseCircle id={`profile_techskill_close_btn_${index}`} onClick={() => removeSkill(e, index)} />
                </span>
              </div>
            );
          })}

        </div>

        <hr className="my-3" />
        <div className="m-3 d-flex justify-content-end">
          <div className="send-invite-btn">
            <ButtonComponent
              onClick={() => {
                onClickInvite();
              }}
              className={isValidEmail(email) ? "enable" : "disable"}
              disabled={(!isValidEmail(email) || !first_name || !last_name || !phone_number)}
              name="Send Invite"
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

      <Breadcrumbs
        breadCrumbTitle="Add Connection"
        breadCrumbParent={{ name: "Home", route: "/connection" }}
        breadCrumbParent2={{
          name: "Connection",
          route: "/connection/overview",
        }}
        breadCrumbActive="Add Connection"
      />

      <div className="pt-4 px-4">
        <div className="d-flex justify-content-between">
          <div>
            <div className="step-text">STEP 1/1</div>
            <div className="step-header">Add Connection</div>
          </div>
          <div className="my-auto">
            <div className="d-flex gap-2">

              <div className="search-box my-auto">
                <div className="table-search border border-1 rounded rounded-1 d-flex bg-white">
                  <Icon.Search className="ficon my-auto" size={16} />
                  <input
                    placeholder="Search for connection"
                    className="form-control"
                    onChange={(e) => {

                      setSearch(e.target.value)
                    }}
                    value={search}
                  // onKeyDown={(e) => {
                  //   e.key === "Enter" && callSearchAPI()
                  // }}
                  />

                </div>
              </div>
              <ButtonComponent
                onClick={() => setDisplaySModal(true)}
                name="INVITE CONNECTION"
                backgroundColor="blue-blue"
              />
            </div>

          </div>
        </div>
        <div className="add-connection-candidate-list-wrapper my-3">
          <CandidateList openModal={openModal} setOpenModal={setOpenModal} setActive={setActive} search={search} />
        </div>
        <div className="add-connection-footer-container">
          <ButtonComponent
            disabled={!active}
            onClick={() => setOpenModal(true)}
            iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
            name="SEND REQUEST"
            backgroundColor="blue-blue"
          />
        </div>
      </div>
    </div>
  );
};

export default AddConnection;
