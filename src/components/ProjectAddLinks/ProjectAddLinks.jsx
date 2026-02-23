import Modal from "react-bootstrap/Modal";
import ButtonComponent from "../Button";
import { useEffect, useState } from "react";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import close from "../../assets/images/survey/mask@3x.png";
import "./ProjectAddLinks.css";
import AnswerBlock from "../AnswerBlock/AnswerBlock";

export default function ProjectAddLinks({
  show,
  handleClose,
  add,
  links,
  skills,
  skillsIndexSubmitted,
}) {
  const [newLink, setNewLink] = useState("");
  const [urls, setUrls] = useState([]);
  const [skillsIndex, setSkillsIndex] = useState(skillsIndexSubmitted);

  const removeLink = (index) => {
    setUrls((p) => {
      let tmp = [...p];
      let first = tmp.slice(0, index);
      let second = tmp.slice(index + 1);
      return [...first, ...second];
    });
  };

  return (
    <div className="project-add-links-container">
      <Modal
        id='modal_header'
        centered
        show={show}
        onHide={() => {
          handleClose();
          setUrls([]);
          setNewLink("");
        }}
        className="add-social-modal"
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header className="close" closeButton>
          <Modal.Title id='link_title'>{links ? "Add Link" : "Tag Skill"}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-4">
          {links ? (
            <>
              <div className="d-flex justify-content-between flex-column mb-2">
                <input
                  id='link_url'
                  type="text"
                  placeholder="Link URL"
                  value={newLink}
                  className="input-url px-2 text-2"
                  onChange={(e) => setNewLink(e.target.value)}
                />
              </div>
              <div className="project-add-links-urls-container">
                <div className="project-add-link-list-container">
                  {urls.map((url, index) => {
                    return (
                      <div className="project-add-link-list-item" key={index}>
                        <p id={`p_url_${index}`} className="project-add-link-list-text">{url}</p>
                        <img
                          id={`img_url_${index}`}
                          src={close}
                          alt="close"
                          className="project-add-link-remove-icon"
                          onClick={() => removeLink(index)}
                        />
                      </div>
                    );
                  })}
                </div>
                <ButtonPrimaryOutlined
                  id='add_url_btn'
                  disabled={newLink.length === 0}
                  title="+ ADD Another Link"
                  backgroundColor="blue-blue"
                  onClick={() => {
                    setUrls((p) => {
                      let tmp = [...p];
                      tmp.push(newLink);
                      return tmp;
                    });
                    setNewLink("");
                  }}
                />
              </div>
            </>
          ) : (
            <div className="project-add-links-tags-container">
              <div className="project-add-links-tags-list-container">
                {skills.map((skill, index) => {
                  return (
                    <AnswerBlock
                      key={index}
                      option={skill}
                      selected={skillsIndex.includes(index)}
                      index={index}
                      onClick={(i) =>
                        setSkillsIndex((p) => {
                          let tmp = [...p];
                          if (p.includes(i)) {
                            let tmp2 = tmp.filter((i2) => i2 !== i);
                            return tmp2;
                          } else {
                            tmp.push(i);
                            return tmp;
                          }
                        })
                      }
                    />
                  );
                })}
              </div>
            </div>
          )}
        </Modal.Body>

        <Modal.Footer>
          {/* <ButtonComponent

            type="button"
            name="ADD"
            size="md"
            onClick={() => {
              if (links) {
                let tmp = [...urls];
                if (newLink) {
                  tmp.push(newLink);
                }
                add(tmp);
              } else {
                add(skillsIndex);
              }
              handleClose();
              setUrls([]);
              setNewLink("");
            }}
          /> */}
          <ButtonPrimary
            id='Add_btn'
            disabled={newLink.length === 0}
            backgroundColor="blue-blue"
            title="add"
            onClick={() => {
              if (links) {
                let tmp = [...urls];
                if (newLink) {
                  tmp.push(newLink);
                }
                add(tmp);
              } else {
                add(skillsIndex);
              }
              handleClose();
              setUrls([]);
              setNewLink("");
            }}
          />
        </Modal.Footer>
      </Modal>
    </div>
  );
}
