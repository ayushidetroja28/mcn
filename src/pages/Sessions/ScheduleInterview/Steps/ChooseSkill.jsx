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
import { Modal, ModalBody } from "reactstrap";
import { GirlClock } from "../../../../assets";
import {
  ButtonComponent
} from "../../../../components";
import LevelSlider from "../../../../components/FeedbackSlider/LevelSlider";
import LevelSliderText from "../../../../components/FeedbackSlider/LevelSliderText";
import { LevelInfo } from "../../../../utils/utils";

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

const ChooseSkill = (props) => {
  const { values, handleChange, skillTree } = props;
  const [modal, setModal] = useState(false);
  const [data, setData] = useState("");
  const [level, setLevel] = useState(1);
  const [skill, setSkill] = useState([]);
  const [activeSkill, setActiveSkill] = useState("");

  const [levelInfo, setLevelInfo] = useState(false);
  const [checked, setChecked] = useState([]);
  const [expanded, setExpanded] = useState([]);

  useEffect(() => {
    if (values?.skills_and_level?.length > 0) {
      let a = [];
      values?.skills_and_level?.map((item) => a.push(item?.name + "_" + item?.id));
      setChecked(a);
      setSkill(values?.skills_and_level)
    }
  }, [values?.skills_and_level])

  const removeSkill = (e, index) => {
    const data = checked.filter((skill) => skill !== e);
    let a = [...skill];
    a.splice(index, 1);
    setSkill(a);
    setChecked(data);
    values.skills_and_level = a;
  };

  const confirmAdd = () => {
    let a = [...skill];
    for (let i = 0; i < activeSkill.length; i++) {
      a.push({
        "id": Number(activeSkill[i]?.split("_")?.[1]),
        "name": String(activeSkill[i]?.split("_")?.[0]),
        "level": Number(level)
      })
    }
    setSkill(a);
    setChecked(data);
    setModal(false);
    setLevel(1);
    values.skills_and_level = a;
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

  return (
    <>
      {modal && confirmation}
      <div className='py-2'>
        <Row style={{ marginBottom: "8rem" }}>
          <Col md="9" className='choose-skill'>

            <CheckboxTree
              nodes={skillTree}
              checked={checked}
              expanded={expanded}
              onCheck={(e, targetNode) => onCheckEvent(e, targetNode)}
              onExpand={(expanded) => setExpanded(expanded)}
              icons={icons}
            />

          </Col>
          <Col>
            <div className="selected-skills-div" id='myDiv'>
              <div className='title'>SELECTED SKILLS</div>
              <div className="selected-skill my-3">
                {skill?.map((e, index) => {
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
    </>
  );
};
export default ChooseSkill;
