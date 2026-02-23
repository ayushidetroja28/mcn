import React from 'react';

import moment from 'moment';
import { Col, Row } from 'reactstrap';
import { Slider } from 'rsuite';
import { SCHEDULE_WATCH } from '../../../assets';
import { ButtonComponent } from '../../../components';

const CEPTimeCommitment = ({ data }) => {

  return (
    <div className='card-content-main-shadow rounded rounded-2 cep-time-commitment'>
      <div className="take-survey-upper-container results-test-details-container cep-structure-upper-container">
        <h2 className="header-2 my-3">Time Commitment</h2>
        <Row>
          <Col md='12' lg='6'>
            <div className='p-2 border border-1 rounded rounded-2 mx-auto'>
              <div className='d-flex justify-content-center align-items-center'>
                <img
                  className="results-candidate-details-image cep-structure-details-image"
                  src={SCHEDULE_WATCH}
                  alt=""
                  height={24}
                />
                <div className='ms-2 me-1 key' id='weekday-key'>{"Weekday - "}</div>
                <div className='value' id='weekday-value'>{`${data?.weekdaysCommitment || 0} Hrs`}</div>

              </div>
            </div>
          </Col>
          <Col md='12' lg='6'>
            <div className='p-2 border border-1 rounded rounded-2 mx-auto'>
              <div className='d-flex justify-content-center align-items-center'>
                <img
                  className="results-candidate-details-image cep-structure-details-image"
                  src={SCHEDULE_WATCH}
                  alt=""
                  height={24}
                />
                <div className='ms-2 me-1 key' id='weekend-key'>{"Weekend - "}</div>
                <div className='value' id='weekend-value'>{`${data?.weekendsCommitment || 0} Hrs`}</div>

              </div>
            </div>
          </Col>

          <Col lg="12" className='mt-5'>

            <div className="">
              {data?.totalDaysRemaining && <Slider
                disabled
                defaultValue={Number(data?.totalTimeline || 0) - Number(data?.totalDaysRemaining || 0)}
                progress
                min={0}
                max={data?.totalTimeline || 0}
                step={1}
              />}
              <div className="d-flex justify-content-between mt-3">
                <div className='p-1 border border-1 rounded rounded-2 slider-lable'>
                  <div className='key'>
                    {moment(data?.planStartDate).format("DD, MMM YY")}
                  </div>
                </div>
                <div className='p-1 border border-1 rounded rounded-2 slider-lable'>
                  <div className='key'>
                    {`${data?.totalDaysRemaining || 0} Days Remaining`}
                  </div>
                </div>
                <div className='p-1 border border-1 rounded rounded-2 slider-lable'>
                  <div className='key'>
                    {moment(data?.planEndDate).format("DD, MMM YY")}
                  </div>
                </div>
              </div>
            </div>
          </Col>

          <Col lg="12" className='mt-5 w-100'>
            <ButtonComponent name={`Efforts required: ${Math.trunc(data?.totalRequiredEfforts) || 0} hours`} className='w-100 effort-btn' />
          </Col>

          <Col lg="12" className='mt-5'>
            <tr className='w-100 d-flex justify-content-between'>
              <td className='w-100'>
                <div className='box-1 px-2 py-4 d-flex justify-content-center align-items-center flex-column'>
                  <div className='key'>
                    Completed
                  </div>
                  <div className='value'>
                    {data?.completedActivities || 0}
                  </div>
                </div>

              </td>
              <td className='w-100'>
                <div className='box-2 px-2 py-4 d-flex justify-content-center align-items-center flex-column'>
                  <div className='key'>
                    Total Time
                  </div>
                  <div className='value'>
                    {Number(data?.weekdaysCommitment || 0) + Number(data?.weekendsCommitment || 0)} hrs/week
                  </div>
                </div>

              </td>
              <td className='w-100'>
                <div className='box-3 px-2 py-4 d-flex justify-content-center align-items-center flex-column'>
                  <div className='key'>
                    No of days
                  </div>
                  <div className='value'>
                    {data?.totalTimeline || 0} Days
                  </div>
                </div>

              </td>
            </tr>
          </Col>
        </Row>


      </div>
    </div>
  )
}

export default CEPTimeCommitment