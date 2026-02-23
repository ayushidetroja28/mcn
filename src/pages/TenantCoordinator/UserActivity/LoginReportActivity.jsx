import moment from 'moment/moment';
import React, { useEffect, useState } from 'react';
import { CSVLink } from 'react-csv';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Col, Modal, ModalBody, Row } from 'reactstrap';
import { DateRangePicker } from 'rsuite';
import 'rsuite/DateRangePicker/styles/index.css';
import { ButtonComponent, Loader } from '../../../components';
import { getUserLoginReportAPI } from '../../../services/slices/tenantSlice';
import { firstCap } from '../../../utils/utils';
import './index.scss';
import loginReportExportCSV from './loginReportExport';
import CustomTableWithPage from '../../../components/Table/CustomTableWithPage';
import NoData from '../../../components/NoData/NoData';


const LoginReportActivity = () => {
    const dispatch = useDispatch();
    const [date, setDate] = useState([new Date(new Date().setDate(new Date().getDate() - 1)), new Date(new Date().setDate(new Date().getDate() - 1))]);
    const [activity, setActivity] = useState([]);
    const [modal, setModal] = useState(false);
    const [activityPerformaed, setActivityPerformaed] = useState(false);

    useEffect(() => {
        dispatch(getUserLoginReportAPI({ start_date: moment(date[0]).format("yyyy-MM-DD"), end_date: moment(date[1]).format("yyyy-MM-DD"), tenant_id: localStorage.getItem("tenant_id") }))
    }, [date])

    const { userLoginReportData, loading } = useSelector((state) => state.tenant)


    const DataRows = () => (
        <>
            {(userLoginReportData?.response?.users || [])?.map((row, index) => (
                <tr key={index}>
                    <td className="text-center cursor-pointer" >{index + 1}</td>
                    <td style={{ maxWidth: "150px", overflow: "hidden" }}>{(row?.username || "")}</td>
                    <td style={{ maxWidth: "100px", overflow: "hidden" }}>{firstCap(row?.first_name || "")}</td>
                    <td style={{ maxWidth: "100px", overflow: "hidden" }}>{firstCap(row?.last_name || "")}</td>
                    <td style={{ maxWidth: "100px", overflow: "hidden" }}>{row?.tenant_id || ""}</td>
                    <td>{row?.last_sign_in ? moment(row?.last_sign_in || "").format('DD MMM,YYYY hh:mm:ss') : ""}</td>
                    <td>{row?.last_sign_out ? moment(row?.last_sign_out || "").format('DD MMM,YYYY hh:mm:ss') : "-"}</td>
                    <td>{row?.duration || "-"}</td>
                    <td className='cursor-pointer '>{row?.activities_performed?.length > 0 ?
                        <b className='text-primary' onClick={() => {
                            setActivity(row?.activities_performed); setModal(true)
                        }}><u>{row?.activities_performed?.length || 0}</u></b> : 0}</td>
                </tr>
            ))}
        </>
    );

    const ColumnHeaders = () => (
        <>
            <th className="text-start header-radius">Sr No.</th>
            <th className="text-start">Username</th>
            <th className="text-start">First name</th>
            <th className="text-start">Last name</th>
            <th className="text-start">TenantID</th>
            <th className="text-start">Last Signin</th>
            <th className="text-start">Last Signout</th>
            <th className="text-start">Duration</th>
            <th className="text-start">Activities</th>
        </>
    );
    const ActivityColumnHeaders = () => (
        <>
            <th className="text-start header-radius">No.</th>
            <th className="text-start">Activity name</th>
            <th className="text-start">Module</th>
            <th className="text-start">Type</th>
            <th className="text-start">Date Time</th>
        </>
    );

    const ActivityModal = () => (
        <Modal
            isOpen={modal}
            toggle={() => {
                setModal(!modal);
            }}
            className="modal-dialog-centered modal-lg"
        >
            <ModalBody className="pb-3 px-sm-3">

                <div className="d-flex justify-content-center">
                    <h6 className="fw-bold my-3 text-success">
                        Activity
                    </h6>
                </div>
                <div className="d-flex justify-content-center">
                    <CustomTableWithPage
                        columnHeaders={<ActivityColumnHeaders />}
                        dataRows={<>
                            {(activity || [])?.map((row, index) => (
                                <tr key={index}>
                                    <td className="text-center cursor-pointer" >{index + 1}</td>
                                    <td>{(row?.activity_name || "")}</td>
                                    <td style={{ maxWidth: "100px", overflow: "hidden" }}>{firstCap(row?.module || "")}</td>
                                    <td style={{ maxWidth: "100px", overflow: "hidden" }}>{firstCap(row?.activity_type || "")}</td>
                                    <td>{row?.activity_datetime ? moment(row?.activity_datetime || "").format('DD MMM,YYYY hh:mm:ss') : "-"}</td>
                                </tr>
                            ))}
                        </>}
                        results={activity} />
                </div>

                <div className="d-flex justify-content-end align-items-end mt-1">
                    <ButtonComponent
                        name="CANCEL"
                        className={`mt-3 px-3 py-2`}
                        onClick={() => setModal(false)}
                    >

                    </ButtonComponent>
                </div>
            </ModalBody>
        </Modal>
    )

    const TotalActivityCount = () => {
        let count = 0;
        userLoginReportData?.response?.activities_count?.map((item) => count = count + item?.count);
        return count;
    }

    return (
        <div>
            {loading && <Loader />}
            {modal && <ActivityModal />}
            <div className='mt-3 d-flex justify-content-between'>
                <div className='d-flex gap-3'>
                    <DateRangePicker placeholder="Select Date Range" value={date} cleanable={false} format="yyyy-MM-dd" onChange={(e) => {
                        setDate(e);
                    }} />

                </div>
                <CSVLink
                    className="survey-response-csv-link-button mt-2"
                    data={loginReportExportCSV(userLoginReportData?.response?.users)}
                >
                    <div className="survey-response-csv-link-button-container">
                        <Button color='primary' disabled={userLoginReportData === null}>
                            EXPORT
                        </Button>
                    </div>
                </CSVLink>
            </div>


            {userLoginReportData === null ? <>
                <div className="d-flex justify-content-center mt-3">
                    <div>
                        <NoData message="No Data Found" id="no_data_for_domain" />
                    </div>
                </div>
            </> : <>
                <Row className='mt-3 match-height'>
                    <Col sm="6" md="4" lg="3">
                        <div className={`box-1 p-4 h-100`}>
                            <div className="d-flex text-center flex-column">
                                <div className="box-name">Total User</div>
                                <div className="box-points">{userLoginReportData?.response?.total_users || 0}</div>
                            </div>
                        </div>

                    </Col>
                    <Col sm="6" md="4" lg="3">
                        <div className={`box-2 p-4 h-100 cursor-pointer`} onClick={() => { TotalActivityCount() > 0 && setActivityPerformaed(!activityPerformaed) }}>
                            <div className="d-flex text-center flex-column">
                                <div className="box-name">Total Activity</div>
                                <div className="box-points"><u>{TotalActivityCount()}</u></div>
                            </div>
                        </div>
                    </Col>
                    {activityPerformaed && <div className='my-3'>
                        <hr />
                        <h6 className='mt-1'><b>Performed Activity</b></h6>
                        <Row>
                            {userLoginReportData?.response?.activities_count?.map((item, index) => <Col sm="6" md="4" lg="3">
                                <div className={`box-3 p-4 h-100`}>
                                    <div className="d-flex text-center flex-column">
                                        <div className="box-name">{firstCap(item?.module)}</div>
                                        <div className="box-points">{item?.count || 0}</div>
                                    </div>
                                </div>
                            </Col>)}
                        </Row>
                    </div>}

                </Row>
                <CustomTableWithPage
                    columnHeaders={<ColumnHeaders />}
                    dataRows={<DataRows />}
                    results={userLoginReportData?.response}
                />
            </>}
        </div>
    )
}

export default LoginReportActivity