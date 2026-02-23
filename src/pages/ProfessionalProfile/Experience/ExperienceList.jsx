import React from "react";
import { Col, Row } from "react-bootstrap";
import { AiOutlinePlus } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

import moment from 'moment';
import { navPaths } from "../../../constants/paths";


import {
  AlertComponent,
  ButtonComponent,
  CardContent,
  PageHeader
} from "../../../components";

const ExperienceList = ({ data }) => {
  const navigate = useNavigate();

  const goToEdit = (id) => {
    navigate(`${navPaths.PROFESSIONAL_EXPERIENCE_EDIT}/${id}`);
  };

  const goToView = (id) => {
    navigate(`${navPaths.PROFESSIONAL_EXPERIENCE_VIEW}/${id}`);
  };

  const handleAnotherPosition = () => {
    navigate(navPaths.PROFESSIONAL_EXPERIENCE_ADD);
  };

  return (
    <>
      <PageHeader title="Experience" />
      <div className="experience-list-div">
        {data[0]?.company_name ? (
          data?.map((d, i) => {
            return (
              <div key={i} className="mb-4">
                <CardContent>
                  <Row>
                    <Col md="11" className="ps-3">
                      <h3 className="list-title">
                        {d?.designation}
                        {", "} <span> {d?.company_name}</span>
                      </h3>
                      <p className="city-country-text">
                        <span>
                          {moment(d?.start_date).format("MMM YYYY")}
                          {" - "}
                          {d?.is_current_company === 0 ? moment(d?.end_date).format("MMM YYYY") : "Current"}
                        </span>
                      </p>
                    </Col>
                    <Col md="1" className="pe-3">
                      <div className="list-btns gap-3">
                        <ButtonComponent
                          type="button"
                          name="VIEW"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToView(d?.id)}
                        />

                        <ButtonComponent
                          type="button"
                          name="EDIT"
                          size="md"
                          variant="outline-primary"
                          onClick={() => goToEdit(d?.id)}
                        />

                        <ButtonComponent
                          type="button"
                          name="DELETE"
                          size="md"
                          variant="outline-primary"
                          onClick={handleAnotherPosition}
                        />
                      </div>
                    </Col>
                  </Row>
                </CardContent>
              </div>
            );
          })
        ) : (
          <AlertComponent variant="danger">
            {/* No records found, please add your details */}
          </AlertComponent>
        )}

        <hr />
        <ButtonComponent
          type="button"
          name="ADD ANOTHER POSITION"
          size="md"
          variant="outline-primary"
          iconBack={<AiOutlinePlus />}
          onClick={handleAnotherPosition}
        />
      </div>
    </>
  );
};

export default ExperienceList;
