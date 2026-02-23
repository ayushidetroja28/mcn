import { useCallback } from "react";
import React, { useState } from "react";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { useRef } from "react";
import {
  MdAddBox,
  MdCheckBox,
  MdCheckBoxOutlineBlank,
  MdFolder,
  MdFolderOpen,
  MdIndeterminateCheckBox,
  MdInsertDriveFile,
} from "react-icons/md";
import ReactPlayer from "react-player";
import CheckboxTree from "react-checkbox-tree";
import "react-checkbox-tree/lib/react-checkbox-tree.css";
import * as Icon from "react-feather";
import { AiFillCloseCircle, AiOutlineMinusCircle } from "react-icons/ai";
import { BsPlusCircle } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Modal, ModalBody } from "reactstrap";
import ButtonComponent from "../Button";
import LevelSlider from "../FeedbackSlider/LevelSlider";
import LevelSlider2 from "../FeedbackSlider/LevelSlider2";
import LevelSliderText from "../FeedbackSlider/LevelSliderText";

export default function TestSkillTree() {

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

  const nodes = [
    {
      "value": "Javascript_216_1",
      "label": "Javascript",
      "children": [
        {
          "value": "Client Web Frameworks_216_2",
          "label": "Client Web Frameworks",
        }
      ]
    },
    {
      "value": "Java_216_1",
      "label": "Java",
      "children": [
        {
          "value": "Java_216_2",
          "label": "Java",
          "children": []
        }
      ]
    },
    {
      "value": "Figma_218_1",
      "label": "Figma",
      "children": [
        {
          "value": "Prototyping_218_2",
          "label": "Prototyping",
          "children": [
            {
              "value": "Design_218_3",
              "label": "Design"
            }
          ]
        }
      ]
    },
    {
      "value": "Web Development_196_1",
      "label": "Web Development",
      "children": [
        {
          "value": "Java_196_2",
          "label": "Java"
        },
        {
          "value": "Web Frameworks and libraries_222_2",
          "label": "Web Frameworks and libraries",
          "children": [
            {
              "value": "Java_222_3",
              "label": "Java"
            },
            {
              "value": "React JS_195_3",
              "label": "React JS"
            }
          ]
        },
        {
          "value": "Rest API, Servers_196_1",
          "label": "Rest API, Servers",
          "children": [
            {
              "value": "Python3_196_2",
              "label": "Python3"
            }
          ]
        }
      ]
    },
    {
      "value": "Python_207_1",
      "label": "Python",
      "children": [
        {
          "value": "API Development_207_2",
          "label": "API Development",
          "children": [
            {
              "value": "Django REST framework_207_3",
              "label": "Django REST framework"
            },
            {
              "value": "GraphQL_206_3",
              "label": "GraphQL"
            },
            {
              "value": "RESTful API design_205_3",
              "label": "RESTful API design"
            }
          ]
        },
        {
          "value": "Database Management_202_1",
          "label": "Database Management",
          "children": [
            {
              "value": "Django ORM_202_2",
              "label": "Django ORM"
            },
            {
              "value": "MongoDB_204_2",
              "label": "MongoDB"
            },
            {
              "value": "Peewee_203_2",
              "label": "Peewee"
            },
            {
              "value": "SQLAlchemy_201_2",
              "label": "SQLAlchemy"
            }
          ]
        },
        {
          "value": "Asynchronous Programming_215_1",
          "label": "Asynchronous Programming",
          "children": [
            {
              "value": "Async/await_215_2",
              "label": "Async/await"
            },
            {
              "value": "Asyncio_213_2",
              "label": "Asyncio"
            },
            {
              "value": "Trio_214_2",
              "label": "Trio"
            }
          ]
        },
        {
          "value": "Middleware_209_1",
          "label": "Middleware",
          "children": [
            {
              "value": "Celery_209_2",
              "label": "Celery"
            },
            {
              "value": "RabbitMQ_211_2",
              "label": "RabbitMQ"
            },
            {
              "value": "Redis_210_2",
              "label": "Redis"
            }
          ]
        },
        {
          "value": "Testing_212_1",
          "label": "Testing",
          "children": [
            {
              "value": "Test-driven development (TDD)_212_2",
              "label": "Test-driven development (TDD)"
            }
          ]
        },
        {
          "value": "Web Frameworks_197_1",
          "label": "Web Frameworks",
          "children": [
            {
              "value": "Django_197_2",
              "label": "Django"
            },
            {
              "value": "FastAPI_200_2",
              "label": "FastAPI"
            },
            {
              "value": "Flask_198_2",
              "label": "Flask"
            },
            {
              "value": "Pyramid_199_2",
              "label": "Pyramid"
            }
          ]
        }
      ]
    }
  ]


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
    11: {
      label: <strong>10+</strong>,
    },
  };


  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [tab, setTab] = useState(0);
  const [data, setData] = useState("");
  const [level, setLevel] = useState(1);
  const [exp, setExp] = useState(1);
  const [skill, setSkill] = useState([]);
  const [skillExp, setSkillExp] = useState([]);
  const [activeSkill, setActiveSkill] = useState("");
  const [checked, setChecked] = useState([]);
  const [expanded, setExpanded] = useState([]);

  const handleProfileEdit = async () => {
    const payload = {
      technical_skills: {
        skill: skill,
        skill_experience: skillExp,
      },
    };

    console.log("------skill----", skill);
  };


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

  const getExp = (e) => {
    return (e == "1" || e == "2") ? "0-2" : (e == "3" || e == "4") ? "2-4" : (e == "5" || e == "6") ? "4-6" : (e == "7" || e == "8") ? "6-8" : (e == "9" || e == "10") ? "8-10" : (e == "11") ? "10-10+" : "";
  }

  const confirmAdd = () => {
    let a = [...skill];
    let b = [...skillExp];
    for (let i = 0; i < activeSkill.length; i++) {
      console.log("---activeSkill----", activeSkill);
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
              <LevelSliderText />
              <LevelSlider heightMarks={lavelList} setValue={setLevel} />
              
              </>
            ) : (
              <LevelSlider2 heightMarks={WorkList} setValue={setExp} name="Select number of years worked" />
            )}
          </Row>
        </div>

        <div className="mt-5 d-flex justify-content-between align-items-end">
          {tab === 0 ? <div></div> : <ButtonComponent
            className="cancel-btn"
            name="BACK"
            color="white"
            variant="outline-primary"
            onClick={() => setTab(0)}
          />}
          {tab === 0 ? <ButtonComponent
            className="confirm-btn ms-2"
            name="NEXT"
            disabled={!level}
            onClick={() => setTab(1)}
          /> : <ButtonComponent
            disabled={!exp}
            className="confirm-btn ms-2"
            name="ADD"
            onClick={() => confirmAdd()}
          />}


        </div>

      </ModalBody>
    </Modal>
  )

  return (
    <div className="test-player-container">
      {modal && confirmation}

      <div className='py-4 px-5'>
        <Row style={{ marginBottom: "8rem" }}>
          <Col md="8" className='choose-skill'>
            {
              <CheckboxTree
                nodes={nodes}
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
                <div className='title'>SELECTED SKILLS</div>
                <div className="selected-skill my-3">
                  {skill.map((e, index) => {
                    console.log(skillExp)
                    return (
                      <div className="skill-name edit-skill-name d-flex justify-content-between" key={index}>
                        <div>
                          {e?.name}
                          <div className="level">{"Level : " + (e?.level) + ", " + skillExp?.[index]?.experence + " yrs"}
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
                    </>
                  )}
                </div>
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


    </div>
  );
}
