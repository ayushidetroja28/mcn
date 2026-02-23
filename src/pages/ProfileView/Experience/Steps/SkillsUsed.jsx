import React, { useState, useEffect } from "react";
import { ButtonComponent } from "../../../../components";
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

const SkillsUsed = (props) => {
  const { values } = props;
  const [checked, setChecked] = useState([]);
  const [expanded, setExpanded] = useState([]);

  const removeSkill = (value) => {
    const data = checked.filter((skill) => skill !== value);
    setChecked(data);
  };

  useEffect(() => {
    setChecked(values.projectSkills);
  }, []);

  useEffect(() => {
    let a = [];
    for (let i = 0; i < checked.length; i++) {
      a.push({
        id: checked[i]?.split("_")?.[1],
        name: checked[i]?.split("_")?.[0],
      })
    }
    values.projectSkills = a;
  }, [checked]);

  return (
    <div className="choose-skill-div py-4" style={{ marginBottom: "70px" }}>

      <Row>
        <Col md="8">
          <CheckboxTree
            nodes={props.filtered}
            checked={checked}
            expanded={expanded}
            onCheck={(checked) => setChecked(checked)}
            onExpand={(expanded) => setExpanded(expanded)}
            icons={icons}
          />
        </Col>
        <Col>
          <div className="selected-skills-div">
            <h6 id="profile_experience_selected_skill">Selected Skills</h6>
            <div className="selected-skills">
              {checked.map((skill, index) => {
                return (
                  <div className="skill-name" id={`profile_experience_skill_${index}`}>
                    {skill.split("_")[0]}
                    <span>
                      <AiFillCloseCircle id={`profile_experience_skill_check_${index}`} onClick={() => removeSkill(skill)} />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Col>
      </Row>
      {/* <div className="step-form-button">
        <hr />
        <ButtonComponent
          type="submit"
          name="NEXT"
          icon={<FaLongArrowAltRight />}
          size="md"
          onClick={nextStep}
        />
      </div> */}
    </div>
  );
};

export default SkillsUsed;
