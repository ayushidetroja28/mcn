import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  CardContent,
  PageHeader
} from "../../../components";

const AwardsList = ({ data }) => {
  let awards = JSON.parse(data || '');

  return (
    <>

      <CardContent title="Awards" id="profile_experience_subheader">
        <div className="experience-list-div">
          {(awards?.map((d, i) => {
            return (
              <div key={i} className="mb-4">
                <Row className="images-upload-main">
                  <Col md="8" className="preview-thumbnail-div">
                    <h3 id="profile_award_award_name" className="list-title mb-2">{`${d?.award_name} Award (${d?.country})`}</h3>
                    {d?.certificate && <>
                      <div className="thumbnail-img">
                        <img id="profile_award_certificate"
                          src={d?.certificate}
                          alt={`Preview `}
                        />
                        <p id="profile_award_certificate_tag">{`Certificate`}</p>
                      </div>
                    </>
                    }
                    {d?.trophies?.map((item, index) => <div key={index} className="thumbnail-img">
                      <>
                        <img id={`profile_award_image${index + 1}`}
                          src={item}
                          alt={`Preview `}
                        />
                        <p id={`profile_award_p${index + 1}`}>{`image${index + 1}`}</p>
                      </>
                    </div>)}

                  </Col>
                </Row>
                <hr />
              </div>
            );
          })
          )}
        </div>
      </CardContent>
    </>
  );
};

export default AwardsList;
