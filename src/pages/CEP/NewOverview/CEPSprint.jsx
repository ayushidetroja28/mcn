import moment from 'moment';
import React, { useEffect, useState } from 'react';

import { Col, Row } from 'reactstrap';

const CEPSprint = ({ data }) => {

  const SkillText = ({ text, id }) => {
    return (
      <Col sm="6" className="text-skill-div d-flex" id={id ? id : ``}>
        <div className='skill-dot my-auto'></div>
        <span className='skill-name-cep ms-2'>{text || ""}</span>
      </Col>
    );
  };

  const moduleName = (name) => name === "tests" ? "Test" : name === "assignments" ? "Assignment" : name === "projects" ? "Project" : name === "coaching_sessions" ? "Coaching session" : name === "mentoring_sessions" ? "Mentoring session" : name === "trainings" ? "Training" : name === "interviews" ? "Interview" : "";

  const sortByDateAscending = (a, b) => {
    return new Date(a.startDate) - new Date(b.startDate);
  };

  const [assigned, setAssigned] = useState([]);
  const [missed, setMissed] = useState([]);

  useEffect(() => {
    if (data?.missed?.length > 0) {
      let a = [];
      {
        (data?.missed || [])?.map((data) => a.push(data))
      }
      setMissed(a.sort(sortByDateAscending))
    } else {
      setMissed([]);
    }
    if (data?.assigned?.length > 0) {
      let b = [];
      {
        (data?.assigned || [])?.map((data) => b.push(data))
      }
      setAssigned(b?.sort(sortByDateAscending))
    } else {
      setAssigned([]);
    }
  }, [data])

  return (
    <div className='bg-white rounded rounded-2 px-2'>
      <Row className='sprint'>
        <Col md="6" sm="12">
          <h4 className="header-4 my-3 text-secondary text-center">Assigned Task</h4>
          {assigned?.length === 0 && (
            <div className="d-flex justify-content-center">
              <div>
                {/* <img src={NO_DATA} height="100" width="100" /> */}
                <p className="text-center my-5">No Data Found</p>
              </div>
            </div>
          )}
          <div className='' style={{ maxHeight: "426px", overflowY: "scroll", overflowX: "hidden" }}>
            {assigned?.map((item) =>
              <div className='p-1'>
                <div className='card-content-main-shadow rounded rounded-2 sprint-card mt-2 p-3'>
                  <div className='d-flex justify-content-between'>
                    <div className='d-flex'>
                      <div className='assigned-dot '></div>
                      <div className='module-name ms-2'>{moduleName(item?.module || "")}</div>
                    </div>
                    <div className='start-date'>
                      {item?.startDate ? moment(item?.startDate).format("DD MMM yyyy") : ''}
                    </div>
                  </div>
                  <div className='my-3'>
                    <div className='name single-line-css'>{item?.professionalDetails ? (item?.professionalDetails?.firstName + " " + item?.professionalDetails?.lastName) : (item?.name || "")}</div>
                    {item?.professionalDetails && <div className='sub-name'>{item?.professionalDetails?.designation || ""}</div>}
                  </div>
                  <hr />
                  <div className='mt-3'>
                    <Row>
                      {item?.skills?.map((item) => <SkillText text={item.name} id={item?.id} />)}

                    </Row>

                  </div>


                </div>
              </div>
            )}
          </div>
        </Col>
        <Col md="6" sm="12">
          <h4 className="header-4 my-3 text-secondary text-center">Missed Task</h4>
          {missed?.length === 0 && (
            <div className="d-flex justify-content-center">
              <div>
                {/* <img src={NO_DATA} height="100" width="100" /> */}
                <p className="text-center my-5">No Data Found</p>
              </div>
            </div>
          )}
          <div className='' style={{ maxHeight: "426px", overflowY: "scroll", overflowX: "hidden" }}>
            {missed?.map((item) =>
              <div className='p-1'>
                <div className='card-content-main-shadow rounded rounded-2 sprint-card mt-2 p-3'>
                  <div className='d-flex justify-content-between'>
                    <div className='d-flex'>
                      <div className='missed-dot '></div>
                      <div className='module-name ms-2'>{moduleName(item?.module || "")}</div>
                    </div>
                    <div className='start-date'>
                      {item?.startDate ? moment(item?.startDate).format("DD MMM yyyy") : ''}
                    </div>
                  </div>
                  <div className='my-3'>
                    <div className='name single-line-css'>{item?.professionalDetails ? (item?.professionalDetails?.firstName + " " + item?.professionalDetails?.lastName) : (item?.name || "")}</div>
                    {item?.professionalDetails && <div className='sub-name'>{item?.professionalDetails?.designation || ""}</div>}
                  </div>
                  <hr />
                  <div className='mt-3'>
                    <Row>
                      {item?.skills?.map((item) => <SkillText text={item.name} id={item?.id} />)}

                    </Row>

                  </div>


                </div>
              </div>
            )}
          </div>
        </Col>
      </Row>

    </div>
  )
}

export default CEPSprint