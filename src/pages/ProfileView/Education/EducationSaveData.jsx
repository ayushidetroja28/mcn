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

const EducationSaveData = ({ data, handleEducationSubmit }) => {
  const navigate = useNavigate();

  const handleAnotherPosition = () => {
    navigate(navPaths.EDUCATION_ADD);
  };

  useEffect(() => {
    if (data.length === 0) {
      navigate(navPaths.EDUCATION_MAIN);
    }
  }, []);


  return (
    <>
      <div className="education-success-div experience-list-div">
        {/* {data?.map((d, i) => {
          return (
            <Row className="mb-3">
              <CardContent key={i}>
                <Col md="112">
                  <h3 className="list-title">{d?.award_name}</h3>
                  <p className="mb-0">Received On:{d?.received_on}</p>
                </Col>
              </CardContent>
            </Row>
          );
        })} */}
        {
          data?.map((d, i) => {
            return (
              <div key={i} className="mb-4">
                <Row className="images-upload-main">
                  <CardContent>
                    <Col md="8" className="preview-thumbnail-div">
                      <h3 id={`profile_eduction_degree`} className="list-title mb-2">{`${d?.degree === "Other Degree" ? d?.otherDegree : d?.degree} (${d?.major})`}</h3>
                      <p className="city-country-text">
                        <span id={`profile_eduction_university`}>{d?.university === "Other University" ? d?.otherUniversity : d?.university}</span> | <span id={`profile_eduction_college`}>{d?.college === "Other College" ? d?.otherCollege : d?.college}</span> | <span id={`profile_eduction_completion_year`}>{d?.completion_year}</span> | <span id={`profile_eduction_grade`}>{d?.grade}</span>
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
          id={`profile_eduction_add_another_position`}
          type="submit"
          name="ADD ANOTHER POSITION"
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
                  type="submit"
                  name={"SUBMIT"}
                  iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
                  size="md"
                  onClick={handleEducationSubmit}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ >
  );
};

export default EducationSaveData;
