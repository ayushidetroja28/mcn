import axios from "axios";
import React, { useEffect, useState } from 'react';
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
import { Col, Row } from 'reactstrap';
import { AskFeedbackGirl, GirlClock } from '../../../assets';
import ButtonComponent from '../../../components/Button/Button';

const ChooseSkill = ({ setStep, setSkillName, setSkillID, skillTree, load, skillName, skillID }) => {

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

  useEffect(() => {
    if (skillName?.length > 0) {
      let a = [];
      skillName?.map((item, index) => {
        a.push(item + "_" + skillID[index])
      })
      setChecked(a);
    }
  }, [])

  const [checked, setChecked] = useState([]);
  const [expanded, setExpanded] = useState([]);
  const [array, setArray] = useState(0);

  const removeSkill = (value) => {
    const data = checked.filter((skill) => skill !== value);
    setChecked(data);
  };

  const clickOnNext = () => {
    let a = [];
    let a1 = [];
    checked.map((item, index) => {
      let l = item?.split("_")[0];
      let l1 = item?.split("_")[1];
      a.push(l);
      a1.push(l1);
    })
    setSkillName(a);
    setSkillID(a1);

    setStep("2");
  }

  return (
    <div className='my-3'>
      <Row style={{ marginBottom: "8rem" }}>
        <Col md="9" className='choose-skill'>
          {
            // load === true && 
            <CheckboxTree
              nodes={skillTree}
              checked={checked}
              expanded={expanded}
              onCheck={(checked) => setChecked(checked)}
              onExpand={(expanded) => setExpanded(expanded)}
              icons={icons}
            />}

        </Col>
        <Col>
          <div className="selected-skills-div" id='myDiv'>
            <div className='title'>SELECTED SKILLS</div>
            <div className="selected-skill my-3">
              {checked.map((skill) => {
                return (
                  <div className="skill-name">
                    {skill.split("_")[0]}
                    <span>
                      <AiFillCloseCircle onClick={() => removeSkill(skill)} />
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

      <div className="survey-bottom">
        <div className="fixed-bottom">
          <div className="py-3 px-5">
            <hr className="w-100 my-4" />
            <div className="d-flex justify-content-between send-request-btn">
              <ButtonComponent
                className={`rounded-1 px-3 py-2 ${checked.length ? "enable" : "disable"
                  }`}
                disabled={!checked.length}
                onClick={() => clickOnNext()}
                name="NEXT"
                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
              />
            </div>
          </div>
        </div>
      </div>

      {
        checked?.length > 0 && <div className="ask-feedback-bottom" >
          <div className="fixed-bottom" style={{ marginRight: `${350}px` }}>
            <div className='position-relative'>
              <div className='d-flex justify-content-end'>
                <img className="me-3" src={AskFeedbackGirl} height={90} alt="" />
              </div>
              <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
                <div className="rounded-2 shadow-sm bg-white d-flex">
                  <div className="px-2 py-4 text-center">
                    Great! you Selected {checked?.length} skills for your Feedback
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }

    </div>
  )
}

export default ChooseSkill