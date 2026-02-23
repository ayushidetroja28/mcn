import React, { useEffect } from 'react';
import { Col, Row, Table } from 'reactstrap';
import { BADGE1, BADGE2, BADGE3, BADGE4, BADGE5, BADGE6, BADGE7 } from '../../assets';
import { useDispatch } from 'react-redux';
import { getALLBadgeAPI } from '../../services/slices/gamificationSlice';
import { useSelector } from 'react-redux';

const Tab1 = () => {

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getALLBadgeAPI());
  }, [])

  const { getALLBadgeData, loading } = useSelector((state) => state.gamification)

  const icon = (index) => {
    return index === "Connections" ? BADGE1 : index === "Interview" ? BADGE2 : index === "Project" ? BADGE3 : index === "Assignment" ? BADGE4 : index === "Survey" ? BADGE5 : index === "Test" ? BADGE6 : BADGE7;
  }
  return (
    <div className='token-data'>
      <Row className='d-flex justify-content-around' style={{ paddingLeft: "250px", paddingRight: "250px" }}>
        {getALLBadgeData?.map((item, index) => (
          <Col md="3" sm="6" className='mt-1'>
            <div className='p-1 d-flex flex-column justify-content-center align-items-center'>
              <img src={icon(item?.badge_name)} height={136} />
              <h6 className='fw-bolder text-primary'>{item?.badge_name || ""}</h6>
            </div>
          </Col>
        ))}
      </Row>

      <hr />
      <Row className='p-5 match-height'>
        <Col md="12" className="cursor-pointer mt-2">
          <div className="bg-white rounded-2 shadow-sm give-feedback position-relative h-100 my-auto">
            <div className="p-3 d-flex justify-content-center my-auto h-100">
              <div className='d-flex'>
                <div className="d-flex my-auto flex-column">
                  <img
                    alt=""
                    className="rounded-5"
                    src={icon(getALLBadgeData?.[6]?.badge_name)}
                    width="136"
                  />
                  <div className="d-flex justify-content-center align-items-center">
                    <div className="Rectangle-Copy d-flex w-100 d-flex justify-content-center text-center align-items-center" style={{ height: "32px" }}>
                      <div className="text d-flex justify-content-center text-center align-items-center fs-6">
                        {getALLBadgeData?.[6]?.badge_name}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className='vr mx-4'>
              </div>
              <div>
                <div className='feedback-message my-auto h-100 d-flex justify-content-center align-items-center'>
                  <Table className='my-auto'>
                    <tbody>
                      {getALLBadgeData?.[6]?.data?.map((item2, index) => (
                        <tr className=''>
                          <th scope="row">
                            <div className="token-card-div">
                              <h6 className='fw-bold fs-6'>{item2?.name || ""}</h6>
                            </div>
                          </th>
                          <td className='credit h-100'>
                            <div className='h-100'>
                              {item2?.description || ""}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
        </Col>
        {getALLBadgeData?.map((item, index) => (
          index < 6 && <Col lg="6" md='12' className="cursor-pointer mt-2">
            <div className="bg-white rounded-2 shadow-sm give-feedback position-relative h-100 my-auto">
              <div className="p-3 d-flex justify-content-start my-auto h-100">
                <div className='d-flex'>
                  <div className="d-flex my-auto flex-column">
                    <img
                      alt=""
                      className="rounded-5"
                      src={icon(item?.badge_name)}
                      width="136"
                    />
                    <div className="d-flex justify-content-center align-items-center">
                      <div className="Rectangle-Copy d-flex w-100 d-flex justify-content-center text-center align-items-center" style={{ height: "32px" }}>
                        <div className="text d-flex justify-content-center text-center align-items-center fs-6">
                          {item?.badge_name}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='vr mx-4'>
                  </div>
                </div>
                <div>
                  <div className='feedback-message my-auto h-100 d-flex justify-content-center align-items-center'>
                    <Table className='my-auto'>
                      <tbody>
                        {item?.data?.length === 6 ? <>
                          {item?.data?.map((item2, index) => (
                            index < 3 && <tr className=''>
                              <th scope="row">
                                <div className="token-card-div">
                                  <h6 className='fw-bold fs-6'>{item2?.name || ""}</h6>
                                </div>
                              </th>
                              <td className='credit h-100'>
                                <div className='h-100'>
                                  {item2?.description + " / " + (item?.data?.[index + 3]?.description || "")}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </> : <>
                          {item?.data?.map((item2, index) => (
                            <tr className=''>
                              <th scope="row">
                                <div className="token-card-div">
                                  <h6 className='fw-bold fs-6'>{item2?.name || ""}</h6>
                                </div>
                              </th>
                              <td className='credit h-100'>
                                <div className='h-100'>
                                  {item2?.description || ""}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </>}
                      </tbody>
                    </Table>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        ))}

        {/* <Col md="3">
          <div className='px-5'>
            <div className="pb-3 px-3 d-flex justify-content-between">
              <h4 className="header-2">Balance Info</h4>
            </div>
            <div className='token over-view'>
              <DashboardBox icon={Dollar} point={getTokenTransactionsData?.tokens_remaining || 0} name="Available Balance" box="avg-feedback" />
              <div className='mt-3'>
                <DashboardBox icon={Dollar} point={getTokenTransactionsData?.total_credited_tokens || 0} name="Total Credited" box="received" />
              </div>
              <div className='mt-3'>
                <DashboardBox icon={Dollar} point={getTokenTransactionsData?.total_debited_tokens || 0} name="Total Debited" box="given" />
              </div>
              <div className='mt-3'>
                <Button color='primary' onClick={() => setModal(true)} className='w-100'> SPEND TOKENS</Button>
              </div>
            </div>
          </div>
        </Col> */}
      </Row>
    </div>
  )
}

export default Tab1