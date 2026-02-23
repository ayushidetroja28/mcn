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

const AwardsSaveData = ({ data, handleAwardsSubmit }) => {
  const navigate = useNavigate();

  const handleAnotherPosition = () => {
    navigate(navPaths.AWARDS_ADD);
  };

  useEffect(() => {
    if (data.length === 0) {
      navigate(navPaths.AWARDS_MAIN);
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
                <Row className="mb-3 images-upload-main">
                  <CardContent key={i} id="profile_award_card">
                    <Col md="11" className="preview-thumbnail-div">
                      <h3 id="profile_award_award_name" className="list-title mb-2">{`${d?.award_name} Award (${d?.country})`}</h3>
                      <div className="thumbnail-img">
                        <>
                          <img
                            id="profile_award_certificate"
                            src={d?.certificate}
                            alt={`Preview `}
                          />
                          <p id="profile_award_certificate_tag">{`Certificate`}</p>
                        </>
                      </div>
                      {d?.trophies?.map((item, index) => <div key={index} className="thumbnail-img">
                        <>
                          <img
                            id={`profile_award_image${index + 1}`}
                            src={item}
                            alt={`Preview `}
                          />
                          <p id={`profile_award_p${index + 1}`}>{`image${index + 1}`}</p>
                        </>
                      </div>)}

                    </Col>
                  </CardContent>
                </Row>
              </div>
            );
          })
        }

        {/* <hr />
        <ButtonComponent
          type="submit"
          name="ADD ANOTHER AWARD"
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
                  onClick={handleAwardsSubmit}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ >
  );
};

export default AwardsSaveData;
