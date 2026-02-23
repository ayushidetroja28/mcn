import React, { useState, useEffect } from "react";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import CheckboxTree from "react-checkbox-tree";
import "react-checkbox-tree/lib/react-checkbox-tree.css";
import * as Icon from "react-feather";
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
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Modal, ModalBody } from "reactstrap";
import { GirlClock } from "../../../assets";
import {
  ButtonComponent
} from "../../../components";
import LevelSlider from "../../../components/FeedbackSlider/LevelSlider";
import { navPaths } from "../../../constants/paths";
import { postProfessionalProfileAPI } from "../../../services/slices/professionalSlice";
import "./TechnicalSkills.styles.scss";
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
  10: "10",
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

const TechnicalSkillsEdit = ({ technicalSkills, initData, skillTree }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [data, setData] = useState("");
  const [level, setLevel] = useState(1);
  const [skill, setSkill] = useState(technicalSkills?.technical_skills || []);
  const [activeSkill, setActiveSkill] = useState("");
  const [levelInfo, setLevelInfo] = useState(false);

  const [checked, setChecked] = useState(initData);
  const [expanded, setExpanded] = useState([]);

  useEffect(() => {
    if (technicalSkills?.technical_skills?.length > 0) {
      setSkill(technicalSkills?.technical_skills);
    }
    if (initData?.length > 0) {
      setChecked(initData);
    }
  }, [technicalSkills, initData])

  const removeSkill = (e, index) => {
    const data = checked.filter((skill) => skill !== e);
    let a = [...skill];
    a.splice(index, 1);
    setSkill(a);
    setChecked(data);
  };

  const confirmAdd = () => {
    let a = [...skill];
    for (let i = 0; i < activeSkill.length; i++) {
      a.push({
        id: activeSkill[i]?.split("_")?.[1],
        name: activeSkill[i]?.split("_")?.[0],
        level: level
      })
    }
    setSkill(a);
    setChecked(data);
    setModal(false);
    setLevel(1);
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
      setChecked(e);
    }
  }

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
          {`Choose your skill level`}
        </div>
        <div className="text-start modal-description">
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
  )

  const handleProfileEdit = async () => {
    const payload = {
      technical_skills: {
        skill: skill
      },
    };

    dispatch(postProfessionalProfileAPI((payload))).then((res) => {
      if (res.data.statusCode === 200) {
        // setIsLoading(false);
        navigate(navPaths.PROFESSIONAL_SOFT_SKILLS_MAIN);
      } else {
        // setIsLoading(false);
      }
    })
  };

  const displayLevel = (e) => {
    return e === "1" ? "Beginner" : e === "3" ? "Intermediate" : e === "5" ? "Expert" : "";
  }


  return (
    <>
      {modal && confirmation}
      <div className='step-text'>STEP 1/1</div>
      <div className='step-header'>Technical Skills</div>
      <div className='step-sub-header mt-1'>Let's showcase your technical capablities & strengths.</div>

      <div className='py-4'>
        <Row style={{ marginBottom: "8rem" }}>
          <Col md="9" className='choose-skill'>
            {
              // load === true && 
              <CheckboxTree
                nodes={skillTree}
                checked={checked}
                expanded={expanded}
                onCheck={(e, targetNode) => onCheckEvent(e, targetNode)}
                onExpand={(expanded) => setExpanded(expanded)}
                icons={icons}
              />}

          </Col>
          <Col>
            <div className="selected-skills-div" id='myDiv'>
              <div className='title'>SELECTED SKILLS</div>
              <div className="selected-skill my-3">
                {skill.map((e, index) => {
                  return (
                    <div className="skill-name edit-skill-name d-flex justify-content-between" key={index}>
                      <div>
                        {e?.name}
                        <div className="level">{"Level : " + (e?.level)}
                        </div>
                      </div>
                      <span className="my-auto">
                        <AiFillCloseCircle onClick={() => removeSkill(e?.name + "_" + e?.id, index)} />
                      </span>
                    </div>
                  );
                })}
                {checked?.length === 0 && (
                  <>
                    <div className="d-flex justify-content-center">
                      <span className="p-5 text-center nodata">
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
          </Col>
        </Row>
      </div>

      <div className="profile-bottom">
        <div className="fixed-bottom">
          <div className="py-3 px-5">
            <hr className="w-100 my-4" />
            <div className="d-flex justify-content-between send-request-btn">
              <ButtonComponent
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

    </>
  );
};
export default TechnicalSkillsEdit;
