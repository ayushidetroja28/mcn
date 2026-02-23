import React from "react";
import { Col, Row } from "react-bootstrap";


import moment from 'moment';
import {
  CardContent,
  PageHeader
} from "../../../components";

const PatentsList = ({ data }) => {
  let patents = JSON.parse(data || '');

  return (
    <>
      <CardContent title="Patent" id="profile_experience_subheader">
        <div className="experience-list-div">
          {(patents?.map((d, i) => {
            return (
              <div key={i} className="mb-4">
                <Row>
                  <Col md="8">
                    <h3 id={`profile_patent_patent_no`} className="list-title mb-2">{`Patent ${d?.patent_no || ""}`}</h3>
                    <p id={`profile_patent_p`} className="city-country-text">
                      <span id={`profile_patent_issued_by`}>{d?.issued_by}</span> | <span>{d?.status}</span>{d?.validity && <>- <span id={`profile_patent_validity`}>
                        {moment(d?.validity).format("DD MMM YYYY")}
                      </span></>}
                    </p>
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

export default PatentsList;
