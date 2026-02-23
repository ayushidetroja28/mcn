import React from "react";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import group5 from "../../../assets/images/icons/group-5.png";
import group from "../../../assets/images/icons/group.png";
import {
  ButtonComponent,
  CardContent,
  PageHeader,
  PageTitle,
} from "../../../components";
import { CoinCounter, Dollar } from "../../../assets";

const OverviewScreen = ({ data }) => {
  const navigate = useNavigate();

  const scheduleInterview = () => {
    navigate(data?.path);
  };
  return (
    <>
      <PageHeader title={data?.head || ""} />
      <CardContent className="interview-overview-div">
        <div className="ms-4 mt-4">
          <PageTitle title={data?.card_head || ""} />
        </div>
        <Row>
          <Col md="8">
            <ul>
              {(data?.card_details || []).map((item, index) => <li className="An-interviewer-will" key={index}>
                {item || ""}
              </li>)}

            </ul>
          </Col>
          <Col>
            <div className="testimg-col">
              <img src={group} />
            </div>
          </Col>
        </Row>
        <h6 className="huryy-up ms-4">{data?.card_end || ""}</h6>

        <ButtonComponent
          type="button"
          name={data?.btn_name || ""}
          className="my-4 ms-4"
          onClick={scheduleInterview}
        />
      </CardContent>
      <div className="feedback-bottom">
        <div className="fixed-bottom">
          <div className="d-flex justify-content-end pb-2 pe-4">
            <div className="upcoming d-flex">
              <div className="rounded-2 shadow-sm bg-white d-flex">
                <div className="px-2 py-4">
                  <span>Get more then </span><span className="feedback-count">4.0</span> Rating in {data?.session || "interview"} & earn <img className="my-auto" src={Dollar} height={15} alt="" /> <span className="coin-count">200</span>
                </div>
                <img className="ms-2 me-3" src={CoinCounter} height={90} alt="" style={{ marginTop: "-21px" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OverviewScreen;
