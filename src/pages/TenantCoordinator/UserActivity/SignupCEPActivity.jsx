import moment from 'moment/moment';
import React, { useEffect, useState } from 'react';
import { CSVLink } from 'react-csv';
import { useDispatch, useSelector } from 'react-redux';
import Select from "react-select";
import { Button, Col, Row } from 'reactstrap';
import { DateRangePicker } from 'rsuite';
import 'rsuite/DateRangePicker/styles/index.css';
import { Loader } from '../../../components';
import { firstCap } from '../../../utils/utils';
import './index.scss';
import signupCEPReportExportCSV from './signupCEPReportExport';
import { getSignupCEPDetailsAPI } from '../../../services/slices/tenantSlice';
import CustomTableWithPage from '../../../components/Table/CustomTableWithPage';
import NoData from '../../../components/NoData/NoData';


const SignupCEPActivity = () => {
    const dispatch = useDispatch();
    const [date, setDate] = useState([new Date(new Date().setDate(new Date().getDate() - 1)), new Date(new Date().setDate(new Date().getDate() - 1))]);
    const [cepTemplate, setCEPTemplate] = useState(false);

    useEffect(() => {
        dispatch(getSignupCEPDetailsAPI({ start_date: moment(date[0]).format("yyyy-MM-DD"), end_date: moment(date[1]).format("yyyy-MM-DD"), tenant_id: localStorage.getItem("tenant_id") }))
    }, [date])

    const { signupCEPDetailsData, loading } = useSelector((state) => state.tenant)


    const DataRows = () => (
        <>
            {(signupCEPDetailsData?.data || [])?.map((row, index) => (
                <tr key={index}>
                    <td className="text-center cursor-pointer" >{index + 1}</td>
                    <td style={{ maxWidth: "150px", overflow: "hidden" }}>{(row?.username || "")}</td>
                    <td style={{ maxWidth: "100px", overflow: "hidden" }}>{firstCap(row?.first_name || "")}</td>
                    <td style={{ maxWidth: "100px", overflow: "hidden" }}>{firstCap(row?.last_name || "")}</td>
                    <td>{(row?.phone || "")}</td>
                    <td>{(row?.email || "")}</td>
                    <td>{(row?.tenant_id || "")}</td>
                    <td>{moment(row?.user_created_at || "").format('DD MMM,YYYY')}</td>
                    <td>{row?.cep_plan_created_date ? moment(row?.cep_plan_created_date || "").format('DD MMM,YYYY') : "-"}</td>
                    <td>{firstCap(row?.cep_template_name || "-")}</td>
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
            <th className="text-start">Mobile</th>
            <th className="text-start">Email</th>
            <th className="text-start">TenantID</th>
            <th className="text-start">User Created Date</th>
            <th className="text-start">CEP Created Date</th>
            <th className="text-start">CEP Template Name</th>
        </>
    );
    const CustomHeader = () => (
        <>

        </>
    );
    return (
        <div>
            {loading && <Loader />}
            <div className='d-flex mt-3 justify-content-between'>
                <div className='d-flex gap-3'>
                    <DateRangePicker placeholder="Select Date Range" value={date} cleanable={false} format="yyyy-MM-dd" onChange={(e) => {
                        setDate(e);
                    }} />

                </div>
                <CSVLink
                    className="survey-response-csv-link-button mt-2"
                    data={signupCEPReportExportCSV(signupCEPDetailsData?.data)}
                >
                    <div className="survey-response-csv-link-button-container">
                        <Button color='primary' disabled={signupCEPDetailsData === null}>
                            EXPORT
                        </Button>
                    </div>
                </CSVLink>
            </div>


            {signupCEPDetailsData === null ? <>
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
                                <div className="box-name">Total Signup User</div>
                                <div className="box-points">{signupCEPDetailsData?.users_count || 0}</div>
                            </div>
                        </div>
                    </Col>
                    <Col sm="6" md="4" lg="3">
                        <div className={`box-2 p-4 h-100 cursor-pointer`} onClick={() => signupCEPDetailsData?.cep_count > 0 && setCEPTemplate(!cepTemplate)}>
                            <div className="d-flex text-center flex-column">
                                <div className="box-name">Total CEP</div>
                                <div className="box-points"><u>{signupCEPDetailsData?.cep_count || 0}</u></div>
                            </div>
                        </div>
                    </Col>
                    {cepTemplate && <div className='my-3'>
                        <hr />
                        <h6 className='mt-1'><b>CEP Templates</b></h6>
                        <Row>
                            {signupCEPDetailsData?.cep_template_stats?.map((item, index) => <Col sm="6" md="4" lg="3">
                                <div className={`box-3 p-4 h-100`}>
                                    <div className="d-flex text-center flex-column">
                                        <div className="box-name">{item?.name}</div>
                                        <div className="box-points">{item?.count || 0}</div>
                                    </div>
                                </div>
                            </Col>)}
                        </Row>
                    </div>}

                </Row>
                <CustomTableWithPage
                    customHeader={<CustomHeader />}
                    columnHeaders={<ColumnHeaders />}
                    dataRows={<DataRows />}
                    results={signupCEPDetailsData}
                />
            </>}
        </div>
    )
}

export default SignupCEPActivity