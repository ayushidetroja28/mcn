import React, { useState } from "react";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import CheckboxTree from "react-checkbox-tree";
import "react-checkbox-tree/lib/react-checkbox-tree.css";
import * as Icon from "react-feather";
import { AiFillCloseCircle, AiFillEdit, AiOutlineMinusCircle } from "react-icons/ai";
import { BsPlusCircle } from "react-icons/bs";
import {
  MdAddBox,
  MdCheckBox,
  MdCheckBoxOutlineBlank,
  MdFolder,
  MdFolderOpen,
  MdIndeterminateCheckBox,
  MdInsertDriveFile,
} from "react-icons/md";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Input, Label, Modal, ModalBody, Nav, NavItem, NavLink } from "reactstrap";
import { CoinCounter, Dollar, GirlClock } from "../../../assets";
import { apiUserProfile } from "../../../axiosCommon";
import {
  ButtonComponent
} from "../../../components";
import LevelSlider from "../../../components/FeedbackSlider/LevelSlider";
import { apiUrl } from "../../../constants/apiUrl";
import { gettechnicalSkills } from "../../../services/slices/technicalSkillsSlice";
import "./TechnicalSkills.styles.scss";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import { useEffect } from "react";
import TokenCreditModal from "../../../components/TokenCreditModal";
import { toast } from "react-toastify";
import LevelSlider2 from "../../../components/FeedbackSlider/LevelSlider2";
import { getCandidateRankCardAPI } from "../../../services/slices/authSlice";
import LevelSliderText from "../../../components/FeedbackSlider/LevelSliderText";
import { LevelInfo } from "../../../utils/utils";

const icons = {
  check: <MdCheckBox color='#7ed321' className="rct-icon rct-icon-check" />,
  uncheck: <MdCheckBoxOutlineBlank color='blue' className="rct-icon rct-icon-uncheck" />,
  halfCheck: (
    <MdIndeterminateCheckBox color='blue' className="rct-icon rct-icon-half-check" />
  ),
  expandClose: <BsPlusCircle className="rct-icon rct-icon-expand-close" />,
  expandOpen: (
    <AiOutlineMinusCircle className="rct-icon rct-icon-expand-open" />
  ),
  expandAll: <MdAddBox className="rct-icon rct-icon-expand-all" />,
  collapseAll: (
    <MdIndeterminateCheckBox className="rct-icon rct-icon-collapse-all" />
  ),
  parentClose: <MdFolder className="rct-icon rct-icon-parent-close" />,
  parentOpen: <MdFolderOpen className="rct-icon rct-icon-parent-open" />,
  leaf: <MdInsertDriveFile className="rct-icon rct-icon-leaf-close" />,
};

const lavelList = {
  1: "1",
  2: "2",
  3: "3",
  4: "4",
  5: "5",
  6: "6",
  7: "7",
  8: "8",
  9: "9",
  10: "10",
};

const WorkList = {
  1: "1",
  2: "2",
  3: "3",
  4: "4",
  5: "5",
  6: "6",
  7: "7",
  8: "8",
  9: "9",
  10: {
    label: <strong>10+</strong>,
  },
};

// const WorkList = [
//   {
//     name: "0-2 yrs",
//     value: "0-2",
//   },
//   {
//     name: "2-4 yrs",
//     value: "2-4",
//   },
//   {
//     name: "4-6 yrs",
//     value: "4-6",
//   },
//   {
//     name: "6-8 yrs",
//     value: "6-8",
//   },
//   {
//     name: "8-10 yrs",
//     value: "8-10",
//   },
//   {
//     name: "10+ yrs",
//     value: "10+",
//   },
// ];

const TechnicalSkillsEdit = ({ technicalSkills, initData, skillTree, newDomain, user_skills }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [modal2, setModal2] = useState(false);
  const [otherSkill, setOtherSkillName] = useState("");
  const [index, setIndex] = useState(null);
  const [tab, setTab] = useState(0);
  const [data, setData] = useState("");
  const [level, setLevel] = useState(1);
  const [exp, setExp] = useState(1);
  const [skill, setSkill] = useState([]);
  const [skillExp, setSkillExp] = useState([]);
  const [activeSkill, setActiveSkill] = useState("");
  const oldDomain = localStorage.getItem("old_domain");
  const [checked, setChecked] = useState(initData);
  const [expanded, setExpanded] = useState([]);

  const [tokenModal, setTokenModal] = useState(false);
  const [creditedToken, setCreditedToken] = useState(0);
  const [userSkills, setUserSkills] = useState(user_skills || []);

  useEffect(() => {
    if (technicalSkills?.skill?.length > 0) {
      setSkill(technicalSkills?.skill);
    }
    if (technicalSkills?.skill_experience?.length > 0) {
      setSkillExp(technicalSkills?.skill_experience);
    }
    if (initData?.length > 0) {
      setChecked(initData);
    }
  }, [technicalSkills, initData])

  useEffect(() => {
    if (user_skills?.length > 0) {
      let a = [];
      user_skills.map((item) => {
        a.push({ name: item?.name, level: item?.level, experence: item?.experence })
      })
      setUserSkills(a);
    }
  }, [user_skills])

  const [active, setActive] = useState("1");
  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  useEffect(() => {
    if (newDomain && oldDomain) {
      if (newDomain != oldDomain) {
        setSkill([]);
        setSkillExp([]);
        setChecked([]);
      }
    }
  }, [oldDomain, newDomain])

  const removeSkill = (e, index) => {
    const data = checked.filter((skill) => skill !== e);
    let a = [...skill];
    a.splice(index, 1);
    setSkill(a);
    let b = [...skillExp];
    b.splice(index, 1);
    setSkillExp(b);
    setChecked(data);
  };

  const addSkill = () => {
    let a = [...userSkills];
    if (index === null) {
      a.push({ name: otherSkill, level: level, experence: getExp(exp) })
    } else {
      a[index].name = otherSkill;
      a[index].level = level;
      a[index].experence = getExp(exp);
    }
    setUserSkills(a);
    setIndex(null);
    setLevel(1);
    setExp(1);
    setOtherSkillName("");
    setModal2(false);
    setTab(0);
  };

  const removeOtherSkill = (index) => {
    let a = [...userSkills];
    a.splice(index, 1);
    setUserSkills(a);
  };

  const getExp = (e) => {
    return (e == "1" || e == "2") ? "0-2" : (e == "3" || e == "4") ? "2-4" : (e == "5" || e == "6") ? "4-6" : (e == "7" || e == "8") ? "6-8" : (e == "9" || e == "10") ? "8-10+" : "";
  }

  const getLevel = (e) => {
    return (e == "0-2") ? 2 : (e == "2-4") ? 4 : (e == "4-6") ? 6 : (e == "6-8") ? 8 : (e == "8-10") ? 10 : (e == "10-10+") ? 11 : "";
  }

  const confirmAdd = () => {
    let a = [...skill];
    let b = [...skillExp];
    for (let i = 0; i < activeSkill.length; i++) {
      a.push({
        id: activeSkill[i]?.split("_")?.[1],
        name: activeSkill[i]?.split("_")?.[0],
        level: level
      })
      b.push({
        id: activeSkill[i]?.split("_")?.[1],
        name: activeSkill[i]?.split("_")?.[0],
        experence: getExp(exp)
      })
    }
    setSkill(a);
    setSkillExp(b);
    setChecked(data);
    setModal(false);
    setExp(1);
    setLevel(1);
    setTab(0);
  }

  const onCheckEvent = (e, targetNode) => {
    if (targetNode.checked === true) {
      setData(e);
      setActiveSkill(e.filter(val => !checked.includes(val)))
      setModal(true);
    } else {
      let array = checked.filter(val => !e.includes(val));
      array.map(a1 => skill.splice(skill.findIndex((a2) => a2?.name === a1?.split("_")?.[0]), 1));
      setSkill(skill);
      array.map(a1 => skillExp.splice(skillExp.findIndex((a2) => a2?.name === a1?.split("_")?.[0]), 1));
      setSkillExp(skillExp);
      setChecked(e);
    }
  }
  const [levelInfo, setLevelInfo] = useState(false);

  const [token_data, setToken] = useState(0);

  useEffect(() => {
    dispatch(getTokenForTaskApi({ "task": "profile_add_10skills" })).then((res) => setToken(res?.data?.response?.token_credits || 0))
  }, [])

  const token = localStorage.getItem("token");
  const headers = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const confirmation = (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered modal-md tech-modal"
    >
      <ModalBody className="pb-3 px-sm-3 give-feedback">
        <div className="modal-name my-3 text-center">
          {tab === 0 ? `Choose your skill level` : `How long have you been working?`}
        </div>
        <div className="text-start modal-description">
          <Row className="match-height d-flex">
            {tab === 0 ? (
              <>
                {<div className="text-start modal-description">
                  <Row className="match-height d-flex">
                    <LevelSliderText />
                    <LevelSlider heightMarks={lavelList} setValue={setLevel} />
                  </Row>

                  <div style={{ marginTop: "38px" }}>
                    <hr />
                    <LevelInfo />
                  </div>

                </div>}
              </>
            ) : (
              <LevelSlider2 heightMarks={WorkList} setValue={setExp} name="Select number of years worked" />
            )}
          </Row>
        </div>


        {tab === 0 ? <>
          <div className="mt-2 d-flex justify-content-end w-100">
            <ButtonComponent
              className="confirm-btn ms-2"
              name="NEXT"
              disabled={!level}
              onClick={() => setTab(1)}
            />
          </div>
        </> : <div className="mt-5 d-flex justify-content-between">
          <ButtonComponent
            className="cancel-btn"
            name="BACK"
            color="white"
            variant="outline-primary"
            onClick={() => setTab(0)}
          /><ButtonComponent
            disabled={!exp}
            className="confirm-btn ms-2"
            name="ADD"
            onClick={() => confirmAdd()}
          /> </div>}



      </ModalBody>
    </Modal>
  )
  const confirmationOtherSkill = (
    <Modal
      isOpen={modal2}
      toggle={() => {
        setModal2(!modal2);
      }}
      className="modal-dialog-centered modal-md tech-modal"
    >
      <ModalBody className="pb-3 px-sm-3 give-feedback">
        <div className="modal-name my-3 text-center">
          {tab === 0 ? `Choose your skill level` : `How long have you been working?`}
        </div>
        <div className="text-start modal-description">
          <div className="d-flex flex-column mb-3 my-2 level-slider other-input">
            {/* <Label className="mb-0 pb-0 heading ms-1">Skill Name</Label> */}
            <input className="other-resume-input" name="other_skill_name" placeholder="Skill Name" value={otherSkill} onChange={(e) => setOtherSkillName(e.target.value)} />

          </div>
          <Row className="match-height d-flex">
            {tab === 0 ? (
              <>
                {<div className="text-start modal-description">
                  <Row className="match-height d-flex">
                    <LevelSliderText />
                    <LevelSlider heightMarks={lavelList} setValue={setLevel} />
                  </Row>

                  <div style={{ marginTop: "38px" }}>
                    <hr />
                    <LevelInfo />
                  </div>
                </div>}
              </>
            ) : (
              <LevelSlider2 heightMarks={WorkList} setValue={setExp} defaultValue={exp} name="Select number of years worked" />
            )}
          </Row>
        </div>

        {tab === 0 ? <>
          <div className="mt-2 d-flex justify-content-end w-100">
            <ButtonComponent
              className="confirm-btn ms-2"
              name="NEXT"
              disabled={!level || !otherSkill}
              onClick={() => setTab(1)}
            />
          </div>
        </> : <div className="mt-5 d-flex justify-content-between">
          <ButtonComponent
            className="cancel-btn"
            name="BACK"
            color="white"
            variant="outline-primary"
            onClick={() => setTab(0)}
          /><ButtonComponent
            disabled={!exp}
            className="confirm-btn ms-2"
            name={index === null ? "ADD" : "EDIT"}
            onClick={() => addSkill()}
          /></div>}

      </ModalBody>
    </Modal>
  )

  const handleProfileEdit = async () => {
    const payload = {
      technical_skills: {
        skill: skill,
        skill_experience: skillExp,
        user_skills: userSkills,
      },
    };

    try {
      const response = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
      const data = response.data;

      if (data.statusCode === 200) {
        // setIsLoading(false);
        if (data?.response?.token?.status === 200) {
          setCreditedToken(data?.response?.token?.tokens_credited)
          setTokenModal(true);
        } else {
          dispatch(getCandidateRankCardAPI());
          navigate("/profileview/experience");
          dispatch(gettechnicalSkills(headers));
        }
      } else {
        toast.error('Something went wrong!')
      }
    } catch (error) {
      toast.error('Something went wrong!')
      // setIsLoading(false);
      const statusCode = error?.response?.status;
      if (statusCode === 401) {
        if (window.location.search) {
          localStorage.setItem("last_path", window.location.pathname + window.location.search);
        } else {
          localStorage.setItem("last_path", window.location.pathname);
        }
        window.location = `/signin`;

      }
    }

  };

  return (
    <>
      {modal && confirmation}
      {modal2 && confirmationOtherSkill}
      {tokenModal && <TokenCreditModal modal={tokenModal} setModal={setTokenModal} token={creditedToken} message="by adding 10+ skills." path="/profileview/experience" />}
      <div className='step-text' id="profile_techskill_step">STEP 1/1</div>
      <div className='step-header' id="profile_techskill_header">Technical Skills</div>
      <div className='step-sub-header mt-1' id="profile_techskill_subheader">Let's showcase your technical capablities & strengths.</div>

      <div className="mx-3">
        <Nav className="mb-0 cursor-pointer feedback-nav" id="techskill_navbar">
          <NavItem>
            <NavLink
              id="techskill_navbar_item1"
              active={active === "1"}
              onClick={() => {
                toggle("1");
              }}
              className={`py-3 ${active === "1"
                ? "text-primary feedback-nav-active"
                : "text-secondary"
                }`}
            >
              <span id="techskill_navbar_item1_span" className="ms-2">Main Skills</span>

            </NavLink>
          </NavItem>

          <NavItem className="ms-3">
            <NavLink
              id="techskill_navbar_item2"
              active={active === "2"}
              onClick={() => {
                toggle("2");
              }}
              className={`py-3 ${active === "2"
                ? "text-primary feedback-nav-active"
                : "text-secondary"
                }`}
            >
              <span id="techskill_navbar_item2_span" className="ms-2">Other Skills</span>

            </NavLink>
          </NavItem>
        </Nav>
        <div className="low-hr" />
      </div>

      {active === "1" ? <div className='py-4'>
        <Row style={{ marginBottom: "8rem" }}>
          <Col md="8" className='choose-skill'>
            {
              <CheckboxTree
                nodes={skillTree}
                checked={checked}
                expanded={expanded}
                onCheck={(e, targetNode) => onCheckEvent(e, targetNode)}
                onExpand={(expanded) => setExpanded(expanded)}
                icons={icons}
              />}

          </Col>
          <Col md="4">
            <div className="d-flex flex-column">
              <div className="selected-skills-div" id='myDiv'>
                <div className='title' id="profile_techskill_selected_skill">SELECTED SKILLS</div>
                <div className="selected-skill my-3">
                  {skill.map((e, index) => {
                    return (
                      <div className="skill-name edit-skill-name d-flex justify-content-between" key={index}>
                        <div id={`profile_techskill_name_${index}`}>
                          {e?.name}
                          <div id={`profile_techskill_level_${index}`} className="level">{"Level : " + (e?.level) + ", " + skillExp?.[index]?.experence + " yrs"}
                          </div>
                        </div>
                        <span className="my-auto">
                          <AiFillCloseCircle id={`profile_techskill_close_btn_${index}`} onClick={() => removeSkill(e?.name + "_" + e?.id, index)} />
                        </span>
                      </div>
                    );
                  })}
                  {checked?.length === 0 && (
                    <>
                      <div className="d-flex justify-content-center">
                        <span className="p-5 text-center nodata" id={`profile_no_techskill`}>
                          Your selected skills will
                          be visible here
                        </span>
                      </div>
                      <div className="p-3 d-flex justify-content-center">
                        <img src={GirlClock} alt="" height={90} />
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div style={{ width: "226px" }}>
                <div className="card mt-2">
                  <div className="upcoming d-flex">
                    <div className="p-3">
                      <span className="">Add 10+ skills and earn </span> <img className="my-auto" src={Dollar} height={15} alt="" /> <span className="coin-count">{token_data}</span>
                    </div>
                    <img className="mt-2" src={CoinCounter} height={90} alt="" />
                  </div>
                </div>

              </div>
            </div>
          </Col>
        </Row>
      </div> : <div className='py-4'>
        <Row style={{ marginBottom: "8rem" }}>
          <Col md="8">
            <div className="d-flex flex-column">
              <div className="selected-skills-div" id='myDiv'>
                <div className="d-flex justify-content-between">
                  <div className='title my-auto' id="profile_techskill_selected_other_skill">SELECTED SKILLS</div>

                  <ButtonComponent
                    variant="outline-primary"
                    id="profile_otehr_techskill_add_btn"
                    onClick={() => setModal2(true)}
                    className={`rounded-1 px-3 py-2 enable`}
                    name={"ADD SKILL"}
                  />
                </div>
                <div className="selected-skill my-3">
                  {userSkills.map((e, index) => {
                    return (
                      <div className="skill-name edit-other-skill-name d-flex justify-content-between" key={index}>
                        <div id={`profile_techskill_name_${index}`} className="my-auto">
                          <div className="my-auto">
                            {e?.name}
                          </div>
                          {e?.level && <div id={`profile_techskill_level_${index}`} className="level">{"Level : " + (e?.level) + ", " + e?.experence + " yrs"}
                          </div>}
                        </div>
                        <span className="my-auto d-flex">
                          <AiFillEdit id={`profile_other_techskill_close_btn_${index}`} onClick={() => {
                            setLevel(e?.level || 1);
                            setExp(getLevel(e?.experence) || 1);
                            setOtherSkillName(e?.name);
                            setIndex(index);
                            setModal2(true)
                          }} />
                          <AiFillCloseCircle className="ms-2" id={`profile_other_techskill_close_btn_${index}`} onClick={() => removeOtherSkill(index)} />
                        </span>
                      </div>
                    );
                  })}
                  {userSkills?.length === 0 && (
                    <>
                      <div className="d-flex justify-content-center">
                        <span className="p-5 text-center nodata" id={`profile_no_other_techskill`}>
                          Your other skills will
                          be visible here
                        </span>
                      </div>
                      <div className="p-3 d-flex justify-content-center">
                        <img src={GirlClock} alt="" height={90} />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>}


      <div className="profile-bottom">
        <div className="fixed-bottom">
          <div className="py-3 px-5">
            <hr className="w-100 my-4" />
            <div className="d-flex justify-content-between send-request-btn">
              <ButtonComponent
                id="profile_techskill_next_btn"
                disabled={!checked.length}
                onClick={handleProfileEdit}
                type="submit"
                className={`rounded-1 px-3 py-2 enable`}
                name={"NEXT"}
                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
              />
            </div>
          </div>
        </div>
      </div>

      {/* <div className="feedback-bottom">
        <div className="fixed-bottom">
          <div className="d-flex justify-content-end pb-2 pe-4">

            <div className="rounded-2 shadow-sm bg-white d-flex">
              <div className="px-2 py-4">
                <span className="ms-2">Add 10+ skills and earn </span> <img className="my-auto" src={Dollar} height={15} alt="" /> <span className="coin-count">{token_data}</span>
              </div>
              <img className="ms-5 me-3" src={CoinCounter} height={90} alt="" style={{ marginTop: "-21px" }} />
            </div>
          </div>
        </div>
      </div> */}

    </>
  );
};
export default TechnicalSkillsEdit;
