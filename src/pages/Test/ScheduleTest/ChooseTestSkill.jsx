import React, { useState } from "react";
import { ButtonComponent } from "../../../components";
import { AiFillCloseCircle, AiOutlineMinusCircle } from "react-icons/ai";
import CheckboxTree from "react-checkbox-tree";
import "react-checkbox-tree/lib/react-checkbox-tree.css";
import {
  MdCheckBox,
  MdCheckBoxOutlineBlank,
  MdAddBox,
  MdIndeterminateCheckBox,
  MdFolder,
  MdFolderOpen,
  MdInsertDriveFile,
} from "react-icons/md";
import { BsPlusCircle } from "react-icons/bs";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { FaLongArrowAltRight } from "react-icons/fa";
import TestLayout from "../../../components/TestLayout";

const nodes = [
  {
    value: "User Interface",
    label: "User Interface",
    children: [
      {
        value: "Wireframe",
        label: "Wireframe",
        children: [
          {
            value: "Low Fidelity",
            label: "Low Fidelity",
          },
          {
            value: "High Fidelity",
            label: "High Fidelity",
          },
        ],
      },
      {
        value: "Mockup",
        label: "Mockup",
      },
      {
        value: "Pototype",
        label: "Pototype",
      },
    ],
  },
];

const icons = {
  check: <MdCheckBox className="rct-icon rct-icon-check" />,
  uncheck: <MdCheckBoxOutlineBlank className="rct-icon rct-icon-uncheck" />,
  halfCheck: (
    <MdIndeterminateCheckBox className="rct-icon rct-icon-half-check" />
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

const ChooseTestSkill = ({ step, nextStep }) => {
  const [checked, setChecked] = useState([]);
  const [expanded, setExpanded] = useState([]);

  const removeSkill = (value) => {
    const data = checked.filter((skill) => skill !== value);
    setChecked(data);
  };

  return (
    <TestLayout>
      <div className="choose-skill-div">
        <div className="step-count">step {step}/2</div>
        <div>
          <h4 className="step-name">Choose your Skill</h4>
        </div>
        <Row>
          <Col md="8">
            <CheckboxTree
              id='skill_tree'
              nodes={nodes}
              checked={checked}
              expanded={expanded}
              onCheck={(checked) => setChecked(checked)}
              onExpand={(expanded) => setExpanded(expanded)}
              icons={icons}
            />
          </Col>
          <Col>
            <div className="selected-skills-div">
              <h6>Selected Skills</h6>
              <div className="selected-skills">
                {checked.map((skill) => {
                  return (
                    <div className="skill-name">
                      {skill}
                      <span>
                        <AiFillCloseCircle id={`remove_${skill}`} onClick={() => removeSkill(skill)} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Col>
        </Row>
        <div className="step-form-button">
          <hr />
          <ButtonComponent
            id='btn_next'
            type="submit"
            name="NEXT"
            icon={<FaLongArrowAltRight />}
            size="md"
            onClick={nextStep}
          />
        </div>
      </div>
    </TestLayout>
  );
};

export default ChooseTestSkill;
