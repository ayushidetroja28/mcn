import React from "react";
import { MdGroups3, MdOutlineSignalCellularAlt } from "react-icons/md";
import { Link } from "react-router-dom";
import TextRounded from "../../../components/TextRounded/TextRounded";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { IconContent } from "../../../components";
import { Connection, LevelRank } from "../../../assets";

const ProjectViewModal = (props) => {
  
  return (
    <Modal {...props} size="lg" className="project-modal">
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          Project 1 Detail
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="px-2">
          <div className="p-icons mb-4">
            <IconContent
              title="Project Type"
              name="Group Project"
              icon={<MdGroups3 />}
              bgColor="#00b3b3"
              imgUrl={Connection}
            />
            <IconContent
              title="Difficulty Level"
              name="Intermediate"
              icon={<MdOutlineSignalCellularAlt />}
              bgColor=" #ff8533"
              imgUrl={LevelRank}
            />
          </div>

          <div className="project-content-div">
            <h1>Project Description</h1>
            <p>
              Your class is to draw an expressive cartoon face! This can be a
              character that develops as you make your sketch, or perhaps one of
              your favorite characters drawn in your style!
            </p>
          </div>

          <div className="project-content-div">
            <h2>Images</h2>
            <div className="thumbnail-img">
              <img
                src={LevelRank}
                alt={`Preview `}
              />
            </div>
            <div className="thumbnail-img">
              <img
                src={LevelRank}
                alt={`Preview `}
              />
            </div>
          </div>
          <div className="project-content-div">
            <h2>Videos</h2>
            <div className="thumbnail-img">
              <img
                src={LevelRank}
                alt={`Preview `}
              />
            </div>
            <div className="thumbnail-img">
              <img
                src={LevelRank}
                alt={`Preview `}
              />
            </div>
          </div>
          <div className="project-content-div">
            <h2>Links</h2>
            <div className="social-links-div">
              <Link to="https://www.dribbble.com" target="_blank">
                www.dribbble.com/sangeeta/Project 1
              </Link>
            </div>
            <div className="social-links-div">
              <Link to="https://www.dribbble.com" target="_blank">
                www.dribbble.com/sangeeta/Project 2
              </Link>
            </div>
          </div>
          <div className="project-content-div clearfix">
            <h2>Skills Used</h2>
            <TextRounded text="Sketching" />
            <TextRounded text="Wireframing" />
            <TextRounded text="Prototyping" />
            <TextRounded text="Mockups" />
            <TextRounded text="Researching" />
          </div>

          <div className="project-content-div">
            <ul className="materials">
              <h1>Materials Used</h1>
              <li>Use Whatever pencils, paper and markers you have available</li>
              <li>Recommended materials</li>
              <li>Prismacolor Premier Non-Photo Blue Pencils</li>
              <li>Strathmore Sketch Pad</li>
              <li>Kneaded Eraser</li>
              <li>Ohuhu Dual Tip Markers</li>
            </ul>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={props.onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ProjectViewModal;
