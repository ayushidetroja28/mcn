import moment from 'moment';
import React, { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import * as Icon from "react-feather";
import { AiOutlinePlus } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import {
  ButtonComponent,
  CardContent
} from "../../../components";
import { navPaths } from "../../../constants/paths";

const PatentsSaveData = ({ data, handlePatentsSubmit }) => {
  const navigate = useNavigate();

  const handleAnotherPosition = () => {
    navigate(navPaths.PATENTS_ADD);
  };

  useEffect(() => {
    if (data.length === 0) {
      navigate(navPaths.PATENTS_MAIN);
    }
  }, []);

  return (
    <>
      <div className="education-success-div experience-list-div">
        {
          data?.map((d, i) => {
            return (
              <div key={i} className="mb-4">
                <Row className="mb-3">
                  <CardContent key={i} id={`profile_patent_details`}>
                    <Col md="11">
                      <h3 className="list-title mb-2" id={`profile_patent_patent_no`}>{`Patent ${d?.patent_no}`}</h3>
                      <p className="city-country-text" id={`profile_patent_p`}>
                        <span id={`profile_patent_issued_by`}>{d?.issued_by}</span> | <span>{d?.status}</span> - <span id={`profile_patent_validity`}>
                          {moment(d?.validity).format("DD MMM YYYY")}
                        </span>
                      </p>
                    </Col>
                  </CardContent>
                </Row>
              </div>
            );
          })
        }

        {/* <hr />
        <ButtonComponent
          id={`profile_patent_add another_patent`}
          type="submit"
          name="ADD ANOTHER PATENT"
          size="md"
          variant="outline-primary"
          className="edit-button"
          iconBack={<AiOutlinePlus />}
          onClick={handleAnotherPosition}
        /> */}
      </div>

      <div className="profile-bottom">
        <div className="fixed-bottom">
          <div className="py-3 px-5">
            <hr className="w-100 my-4" />
            <div className="d-flex justify-content-between send-request-btn">
              <div className="exp-step-form-button">
                <ButtonComponent
                  id="profile_patent_submit"
                  type="submit"
                  name={"SUBMIT"}
                  iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                  size="md"
                  onClick={handlePatentsSubmit}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ >
  );
};

export default PatentsSaveData;
