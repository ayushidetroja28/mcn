import React from "react";
import { Col, Container, ListGroup, Row } from "react-bootstrap";
import { FaUsers } from "react-icons/fa";
import { HiOutlineDocument } from "react-icons/hi";
import { ImUsers } from "react-icons/im";
import { SiElementor } from "react-icons/si";
import { TfiNotepad } from "react-icons/tfi";
import {
  Label,
  Line,
  LineChart,
  XAxis,
  YAxis
} from "recharts";
import training from "../../../assets/images/icons/training.png";
import { CardContent, PageHeader, TextRounded } from "../../../components";
import "./OverView.scss";

const OverView = () => {
  const data = [
    {
      uv: 0,
    },
    {
      uv: 3,
    },
    {
      uv: 8,
    },
    {
      uv: 5,
    },
    {
      uv: 12,
    },
    {
      uv: 9,
    },
    {
      uv: 16,
    },
  ];
  return (
    <>
      <>
        <PageHeader title="Overview" />
        <Container>
          <Row>
            <Col className="ps-0">
              <CardContent title="Your Progress">
                <p>
                  This graphs shows your overall CEP progress in Time vs
                  Expertise
                </p>
                <LineChart
                  width={330}
                  height={320}
                  data={data}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <XAxis dataKey="name" tick={false}>
                    <Label
                      value="Time"
                      offset={0}
                      position="outside"
                      fontSize={12}
                    />
                  </XAxis>
                  <YAxis
                    tick={false}
                    dx={10}
                    label={{
                      value: "Experties",
                      position: "inside",
                      fontSize: 12,
                      angle: -90,
                    }}
                  ></YAxis>
                  <Line
                    type="monotone"
                    dataKey="uv"
                    stroke="#4e8ae2"
                    fill="cfdef5"
                    strokeWidth={2}
                  />
                </LineChart>
                <div className="chart-css">
                  <p>
                    <span>A</span> - You are here (current position)
                  </p>
                  <p>
                    <span>B</span> - Destination
                  </p>
                </div>
              </CardContent>
            </Col>
            <Col className="pe-0">
              <CardContent title="CEP Details">
                <ListGroup variant="flush">
                  <ListGroup.Item className="cep-list-item">
                    <div className="cep-div">
                      <div className="cep-icon-text">
                        <div className="cep-icon" style={{ backgroundColor: "#75cddb" }}>
                          <img src={training} />
                        </div>
                        <p>Trainings</p>
                      </div>
                      <div className="cep-number">12</div>
                    </div>
                  </ListGroup.Item>
                  <ListGroup.Item className="cep-list-item">
                    <div className="cep-div">
                      <div className="cep-icon-text">
                        <div className="cep-icon" style={{ backgroundColor: "#f4b36d" }}>
                          <FaUsers />
                        </div>
                        <p>Interviews</p>
                      </div>
                      <div className="cep-number">5</div>
                    </div>
                  </ListGroup.Item>
                  <ListGroup.Item className="cep-list-item">
                    <div className="cep-div">
                      <div className="cep-icon-text">
                        <div className="cep-icon" style={{ backgroundColor: "#47d59f" }}>
                          <HiOutlineDocument color="#ffffff" stroke="#ffffff" />
                        </div>
                        <p>Tests</p>
                      </div>
                      <div className="cep-number">10</div>
                    </div>
                  </ListGroup.Item>
                  <ListGroup.Item className="cep-list-item">
                    <div className="cep-div">
                      <div className="cep-icon-text">
                        <div className="cep-icon" style={{ backgroundColor: "#ff5cc8" }}>
                          <SiElementor />
                        </div>
                        <p>Mentoring Sessions</p>
                      </div>
                      <div className="cep-number">5</div>
                    </div>
                  </ListGroup.Item>
                  <ListGroup.Item className="cep-list-item">
                    <div className="cep-div">
                      <div className="cep-icon-text">
                        <div className="cep-icon" style={{ backgroundColor: "#e45756" }}>
                          <ImUsers />
                        </div>
                        <p>Coaching Sessions</p>
                      </div>
                      <div className="cep-number">5</div>
                    </div>
                  </ListGroup.Item>
                  <ListGroup.Item className="cep-list-item">
                    <div className="cep-div">
                      <div className="cep-icon-text">
                        <div className="cep-icon" style={{ backgroundColor: "#1f6bd9" }}>
                          <TfiNotepad />
                        </div>
                        <p>Projects</p>
                      </div>
                      <div className="cep-number">5</div>
                    </div>
                  </ListGroup.Item>
                </ListGroup>
              </CardContent>
            </Col>
          </Row>
        </Container>
        <CardContent title="Skills Covered">
          <TextRounded text="Photoshop" />
          <TextRounded text="Wireframe" />
          <TextRounded text="Prototype" />
          <TextRounded text="Illustrator" />
          <TextRounded text="Low fidelity wireframe" />
          <TextRounded text="Sitemap" />
          <TextRounded text="User Flows" />
          <TextRounded text="Card Sorting" />
          <TextRounded text="User persona" />
          <TextRounded text="Mind Map" />
          <TextRounded text="Mockup" />
        </CardContent>
      </>
    </>
  );
};

export default OverView;
