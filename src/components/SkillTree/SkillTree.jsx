import React, { useEffect, useState } from "react";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import CheckboxTree from "react-checkbox-tree";
import "react-checkbox-tree/lib/react-checkbox-tree.css";
import { AiFillCloseCircle, AiOutlineMinusCircle } from "react-icons/ai";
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
import { ButtonComponent, Input } from "../../components";
import "./TechnicalSkills.styles.scss";
import { Modal, ModalBody } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AskFeedbackGirl, GirlClock } from "../../assets";
import "./ChooseSkill.css";
import { ButtonSecondary, ButtonSecondaryOutlined } from "../Buttons/Buttons";
// import { setSkills } from "../../redux/Test/slice";
import { useSelector } from "react-redux";
import { getAllTest, getTest } from "../../services/slices/testSlice";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";
import rightArrow from "../../assets/images/survey/right-arrow.png";
import { setSkillsForJobs } from "../../services/slices/jobSlice";
import LevelSlider from "../FeedbackSlider/LevelSlider";
import LevelSliderText from "../FeedbackSlider/LevelSliderText";
import { LevelInfo } from "../../utils/utils";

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

const icons = {
  check: <MdCheckBox color="#7ed321" className="rct-icon rct-icon-check" />,
  uncheck: (
    <MdCheckBoxOutlineBlank
      color="blue"
      className="rct-icon rct-icon-uncheck"
    />
  ),
  halfCheck: (
    <MdIndeterminateCheckBox
      color="blue"
      className="rct-icon rct-icon-half-check"
    />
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

export default function SkillTree({
  steps,
  to,
  technicalSkills,
  initData,
  // skills,
  showDefaults,
  onClose,
  nodes,
  createProject,
  goBack,
  backTo,
  nextTo,
  domain,
  jobs,
  allSubSkills,
}) {
  const { skills } = useSelector((state) => state.test);
  const { jobDetail, updatePointer, skill: jobSkills } = useSelector((state) => state.job);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [tab, setTab] = useState(0);
  const [data, setData] = useState("");
  const [level, setLevel] = useState(localStorage.getItem("level_based") === 'no' ? 10 : 1);
  const [exp, setExp] = useState("");
  const [skill, setSkill] = useState(
    jobs ? (updatePointer ? (jobSkills ? jobSkills : (jobDetail.skill ? jobDetail.skill : [])) : []) : skills ? skills : []
  );
  const [skillExp, setSkillExp] = useState(
    technicalSkills?.skill_experience || []
  );
  const [activeSkill, setActiveSkill] = useState("");
  const [skillTree, setSkillTree] = useState({});
  const [levelInfo, setLevelInfo] = useState(false);

  const [checked, setChecked] = useState(initData);
  const [expanded, setExpanded] = useState([]);

  useEffect(() => {
    if (allSubSkills) {
      let skillArr = [];
      (jobs ? (updatePointer ? (jobSkills ? jobSkills : (jobDetail.skill ? jobDetail.skill : [])) : []) : skills)?.forEach((skill) => {
        skillArr.push(skill.name);
      });
      let arr = [];
      allSubSkills.forEach((skill) => {
        if (
          skillArr?.includes(skill.label) ||
          skillArr?.includes(" " + skill.label)
        ) {
          arr.push(skill.value);
        }
      });
      setChecked(arr);
    }
  }, [allSubSkills, nodes]);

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

  const confirmAdd = () => {
    let a = [...skill];
    let b = [...skillExp];
    for (let i = 0; i < activeSkill.length; i++) {
      a.push({
        id: activeSkill[i]?.split("_")?.[1],
        name: activeSkill[i]?.split("_")?.[0],
        level: level,
      });
      b.push({
        id: activeSkill[i]?.split("_")?.[1],
        name: activeSkill[i]?.split("_")?.[0],
        experence: exp,
      });
    }
    setSkill(a);
    setSkillExp(b);
    setChecked(data);
    setModal(false);
    setExp("");
    setLevel("");
    setTab(0);
  };

  const confirmAddWithoutLevel = (dummyActiveSkill) => {
    let a = [...skill];
    let b = [...skillExp];
    for (let i = 0; i < dummyActiveSkill.length; i++) {
      a.push({
        id: dummyActiveSkill[i]?.split("_")?.[1],
        name: dummyActiveSkill[i]?.split("_")?.[0],
        level: level,
      });
      b.push({
        id: dummyActiveSkill[i]?.split("_")?.[1],
        name: dummyActiveSkill[i]?.split("_")?.[0],
        experence: exp,
      });
    }
    setSkill(a);
    setSkillExp(b);
    // setChecked(data);
    setExp("");
    // setLevel("");
    // setTab(0);
  };



  const onCheckEvent = (e, targetNode) => {
    // console.log(e, targetNode);
    if (targetNode.checked === true) {
      setData(e);
      setActiveSkill(e.filter((val) => !checked?.includes(val)));
      if (localStorage.getItem("level_based") === 'no') {
        let a = e.filter((val) => !checked?.includes(val));
        confirmAddWithoutLevel(a);
        setChecked(e);
      } else {
        setModal(true);
      }
    } else {
      let array = checked.filter((val) => !e.includes(val));
      const result = array.map((a1) =>
        skill.findIndex((a2) => a2?.name === a1?.split("_")?.[0])
      );
      if (result !== -1) {
        let a = [...skill];
        let b = [...skillExp];
        result.map((item) => {
          a.splice(item, 1);
          b.splice(item, 1);
        });
        setSkill(a);
        setSkillExp(b);
        setChecked(e);
      }
    }
  };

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
      style={{ zIndex: "9999" }}
      id='confirmation'
    >
      <ModalBody
        className="pb-3 px-sm-3 give-feedback"
        style={{ zIndex: "9999" }}
        id='confirmation_body'
      >
        <div className="modal-name my-3 text-center" id='modal_header'>
          {`Choose your skill level`}
        </div>
        <div className="text-start modal-description">
          <Row className="match-height d-flex">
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

          </Row>
        </div>

        {<div className="mt-5 d-flex justify-content-end align-items-end">
          <ButtonComponent
            id='btn_add'
            disabled={!level}
            className="confirm-btn ms-2"
            name="ADD"
            onClick={() => confirmAdd()}
          />
        </div>}


      </ModalBody>
    </Modal>
  );

  const handleProfileEdit = async () => {
    let skillPayload = [];
    let tmp_obj = {
      id: "",
      name: "",
      level: "",
    };

    skill.forEach((data) => {
      let tmp = { ...tmp_obj };
      tmp.id = +data.id;
      tmp.name = data.name;
      tmp.level = +data.level;
      skillPayload.push(tmp);
    });
    if (jobs) {
      dispatch(setSkillsForJobs(skillPayload));
    } else {
      dispatch(getAllTest({ skills: skillPayload, page: 1, count: 20 }))
      // dispatch(getTest(skillPayload));
    }
    navigate(to);
  };

  return (
    <div className="choose-skill-temp-main">
      <div className="choose-skill-tem-container">
        {steps && (
          <h1 className="text-3 choose-skill-tree-header-sub-text" id='stpe'>STEP 2/2</h1>
        )}
        <h1 className="header-1" id='step_header'>{jobs ? 'Choose skills for the Job Position' : 'Choose your skill'}</h1>
      </div>
      {modal && confirmation}
      <div className="">
        <Row>
          <Col md="9" className="choose-skill skill-tree-main-container">
            {
              // load === true &&
              <CheckboxTree
                id='skill_tree'
                nodes={nodes}
                checked={checked}
                expanded={expanded}
                onCheck={(e, targetNode) => onCheckEvent(e, targetNode)}
                onExpand={(expanded) => setExpanded(expanded)}
                icons={icons}
              />
            }
          </Col>
          <Col>
            <div className="selected-skills-div" id="myDiv">
              <div className="title" id='selected_skill'>SELECTED SKILLS</div>
              <div className="selected-skill my-3">
                {skill?.map((e, index) => {
                  return (
                    <div
                      className="skill-name edit-skill-name d-flex justify-content-between"
                      key={index}
                    >
                      <div id={`div_${e?.name}`}>{e?.name}</div>
                      <span className="my-auto">
                        <AiFillCloseCircle
                          id={`close_${e?.name}`}
                          onClick={() =>
                            removeSkill(e?.name + "_" + e?.id, index)
                          }
                        />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Col>
        </Row>
      </div>
      <div className="question-container-footer">
        <div
          className={`question-share-button-container ${goBack ? "question-share-button-container-with-back" : ""
            }`}
        >
          {goBack ? (
            <>
              <ButtonSecondaryOutlined
                id='btn_back'
                title="back"
                backgroundColor="blue-blue"
                backImage={leftArrow}
                onClick={() => navigate(backTo)}
              />
              <ButtonSecondary
                id='btn_next'
                title="next"
                disabled={skill.length === 0}
                backgroundColor="blue-blue"
                frontImage={rightArrow}
                onClick={() => {
                  handleProfileEdit();
                  navigate(nextTo);
                }}
              />
            </>
          ) : (
            <ButtonSecondary
              title={
                createProject ? "Create" : !showDefaults ? "Confirm" : "Next"
              }
              id={`btn_${createProject ? "Create" : !showDefaults ? "Confirm" : "Next"
                }`}
              backgroundColor="blue-blue"
              onClick={() => handleProfileEdit()}
            />
          )}
        </div>
      </div>
    </div>
  );
}
