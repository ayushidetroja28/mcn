import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Col, Label, Row } from "reactstrap";
import { Avatar, NoFeedback } from "../../../assets";
import { ButtonComponent, Loader } from "../../../components";
import CircleProgressWithRange from "../../../components/FeedbackCircleProgress/CircleProgressWithRange";
import CustomPagination from "../../../components/Table/CustomTable";
import { getMatchCandidates, jobResumeExtractorAPI, showInterestAPI } from "../../../services/slices/jobSlice";
import { dummyImage, firstCap, groqConfig, groqQuery, groqQueryUrl, normalConfig, readFileAsync } from "../../../utils/utils";
import LoadingModal from "../../ResumeInterview/Modal/LoadingModal";
import '../index.scss';
import { inviteConnectionApi } from "../../../services/slices/connectionSlice";
import * as Icon from "react-feather";
import ExternalCandidateModal from "../../ResumeInterview/Modal/ExternalCandidateModal";

export default function ExternalCandidateList() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    // const id = location.search.replaceAll("?id=", "");
    const { id } = useParams();

    const { matchCandidateFilter, getMatchCandidatesData, loading } = useSelector((state) => state.job);
    const { load = loading } = useSelector((state) => state.connection);

    const [match_data, setMatchData] = useState([]);
    const [perPage, setPerPage] = useState(12);
    const [currentPage, setCurrentPage] = useState(1);
    const [checked, setChecked] = useState(false);
    const [selectedData, setSelectedData] = useState([]);
    const [totalUploadData, setTotalUploadData] = useState(0);

    useEffect(() => {
        if (getMatchCandidatesData?.job?.total_uploaded_resume) {
            setTotalUploadData(getMatchCandidatesData?.job?.total_uploaded_resume);
        }
        if (getMatchCandidatesData?.matching_candidates) {
            let a = [];
            getMatchCandidatesData?.matching_candidates?.map((item) => {
                a.push({
                    "checked": false,
                    "candidate": {
                        "id": item?.candidate?.id,
                        "first_name": item?.candidate?.first_name,
                        "last_name": item?.candidate?.last_name,
                        "active_from": item?.candidate?.active_from_days,
                        "profile_photo": item?.candidate?.profile_photo,
                        'current_designation': item?.candidate?.current_designation,
                        'current_company_name': item?.candidate?.current_company,
                        "skills": item?.candidate?.skills,
                        "experience_years": item?.candidate?.experience_years || 0,
                        "location": item?.candidate?.location,
                        "job_type_preference": item?.candidate?.job_type_preference || "",
                        "match_details": item?.candidate?.match_details,
                        "phone": item?.candidate?.mobile,
                        "email": item?.candidate?.email,
                    },
                    "relevance_score": item?.relevance_score,
                    "job_tracking_status": item?.candidate?.job_tracking_status,
                    "job_activity_status": item?.candidate?.job_activity_status,
                })
            })
            setMatchData(a);
        }

    }, [getMatchCandidatesData])

    useEffect(() => {
        let payload = getPayload(matchCandidateFilter, currentPage);
        dispatch(getMatchCandidates(payload))
    }, [id])

    useEffect(() => {
        if (matchCandidateFilter) {
            let payload = getPayload(matchCandidateFilter, currentPage);
            dispatch(getMatchCandidates(payload))
        }
    }, [matchCandidateFilter])


    const getPayload = (filter, page) => {
        let filterPayload = {
            "job_id": id,
            "page": page,
            "count": perPage,
            "external_candidates_data": true,
        };
        if (filter?.skills) {
            filterPayload.skills = filter?.skills
        }
        if (filter?.job_type_preference) {
            filterPayload.job_type_preference = filter?.job_type_preference
        }
        if (filter?.education) {
            filterPayload.education = filter?.education
        }
        if (filter?.location) {
            filterPayload.location = filter?.location
        }
        if (filter?.job_tracking_status) {
            filterPayload.job_tracking_status = filter?.job_tracking_status
        }
        if (filter?.min_experience) {
            filterPayload.min_experience = filter?.min_experience
        }
        if (filter?.max_experience) {
            filterPayload.max_experience = filter?.max_experience
        }
        return filterPayload
    }

    const handlePageChange = (pageNumber) => {
        let payload = getPayload(matchCandidateFilter, pageNumber);
        setCurrentPage(pageNumber);
        dispatch(getMatchCandidates(payload));
    };

    const [loader, setIsLoading] = useState(false);
    const [afterSubmitModal, setAfterSubmitModal] = useState(false);

    const getAllInfo = (file) => {
        setTimeout(async () => {
            const [resumeUrl] = await Promise.all([
                updateResumeonS3(file[0])
            ]);

            dispatch(jobResumeExtractorAPI({
                "s3_url": resumeUrl,
                "job_id": Number(id)
            })).then((mainRes) => {
                // dispatch(getMatchCandidates(getPayload(matchCandidateFilter, currentPage)));
                setIsLoading(false);
                setAfterSubmitModal(true);
            })
        }, 500);
    };

    const changePDF = (file) => {
        if (file[0].type.includes("zip")) {
            getAllInfo(file)
        } else {
            setIsLoading(false);
            toast.error("Please upload only ZIP file of resume!");
        }
    };

    const getProfileInfo = async (text) => {
        const response = await fetch(groqQueryUrl, { method: 'POST', headers: groqConfig.headers, body: JSON.stringify(groqQuery(text)) });
        if (response.status === 200) {
            const data = await response.json();
            return data?.choices?.[0]?.message?.content;
        } else if (response.status === 429) {
            return 429;
        } else {
            return null;
        }
    }

    const updateResumeonS3 = async (file) => {
        const fileContent = await readFileAsync(file);
        const response = await fetch(process.env.REACT_APP_API_UPLOAD_FILE + "/signed_url", { method: 'POST', headers: normalConfig.headers, body: JSON.stringify({ filename: file?.name, tag: "projects", }) });
        if (response.status === 200) {
            const data = await response.json();
            let url = data?.response?.generated_url;
            const response2 = await fetch(data?.response?.generated_url, { method: 'PUT', headers: { "Content-Type": "application/octet-stream", }, body: (fileContent) });
            if (response2.status === 200) {
                // const data2 = await response2.json();
                return url.split("?")[0];
            } else {
                return null;
            }
        } else {
            return null;
        }
    }

    const showInterestClick = (ids) => {

        ids?.map((item, index) => {
            dispatch(inviteConnectionApi(item)).then((res) => {
                if (ids?.length === index + 1) {
                    let payload2 = getPayload(matchCandidateFilter, currentPage);
                    dispatch(getMatchCandidates(payload2))
                }
            });
        })

    }

    const setCheckedChange = (e, index) => {
        let a = [...match_data]
        a[index].checked = e;
        setMatchData(a)
        if (e) {
            let b = [...selectedData]
            b.push({
                "id": match_data?.[index]?.candidate?.id || "",
                "email": match_data?.[index]?.candidate?.email || "",
                "first_name": match_data?.[index]?.candidate?.first_name || "",
                "last_name": match_data?.[index]?.candidate?.last_name || "",
                "phone_number": match_data?.[index]?.candidate?.phone || "",
                "invitation_for": "job_invite",
                "job_id": id
            });
            setSelectedData(b);
        } else {
            let b = [...selectedData]
            setSelectedData(b.filter(item => item.id !== match_data?.[index]?.candidate?.id));
        }
    }

    const setSelectAll = (e) => {
        if (e) {
            let a = [...match_data]
            a.map((item) => (item.job_tracking_status === 'Interest Declined' || item.job_tracking_status === null || !item.job_tracking_status) && (item.checked = true));
            setMatchData(a)
            setChecked(true);
            let b = [];
            a?.map((item) => item?.checked === true && b.push({
                "id": item?.candidate?.id || "",
                "email": item?.candidate?.email || "",
                "first_name": item?.candidate?.first_name || "",
                "last_name": item?.candidate?.last_name || "",
                "phone_number": item?.candidate?.phone || "",
                "invitation_for": "job_invite",
                "job_id": id
            }));
            setSelectedData(b);
        } else {
            let a = [...match_data]
            a.map((item) => (item.job_tracking_status === 'Interest Declined' || item.job_tracking_status === null || !item.job_tracking_status) && (item.checked = false));
            setMatchData(a)
            setSelectedData([]);
            setChecked(false);
        }
    }


    return (
        <div className="create-jobs-container">
            {loader && <LoadingModal modal={loader} setModal={setIsLoading} text={["In the works.", "Unleashing AI power.", "Hold on tight."]} />}
            {afterSubmitModal && <ExternalCandidateModal modal={afterSubmitModal} setModal={setAfterSubmitModal} />}
            {loading && <Loader />}
            {load && <Loader />}
            <div className="my-jobs-container" style={{ padding: "10px" }}>
                {<div className="d-flex justify-content-between">
                    {match_data?.length !== 0 ? <div className="mt-auto">
                        <input className="ms-3 me-1" type="checkbox" checked={checked} onChange={(e) => setSelectAll(e.target.checked)} />SELECT ALL
                    </div> : <div></div>}
                    <div className="d-flex gap-3 flex-wrap">
                        {match_data?.length !== 0 && <div className="mt-auto">
                            <ButtonComponent
                                disabled={!selectedData?.length > 0}
                                className="cancel-request w-100 mt-auto"
                                name="SHOW INTEREST"
                                onClick={() => { showInterestClick(selectedData) }}
                            />
                        </div>}
                        <div>
                            <label
                                htmlFor="profilePic"
                                className="cursor-pointer"
                            >
                                <Label className="form-Label"></Label>
                                <div className="position-relative">
                                    <div className='d-flex my-1'>
                                        <div className='text-white bg-primary px-2 rounded-1 text-nowrap' style={{ paddingTop: "9px", paddingBottom: "9px" }}>
                                            UPLOAD RESUME
                                        </div>
                                    </div>
                                </div>
                                <input
                                    hidden
                                    type="file"
                                    name='profilePic'
                                    id='profilePic'
                                    accept="zip/*"
                                    placeholder="Select resume"
                                    multiple={false}
                                    onChange={(e) => {
                                        setIsLoading(true);
                                        const files = e.target.files;
                                        changePDF(files);
                                    }}

                                />
                            </label>
                        </div>
                        <div className="mt-auto" style={{ marginLeft: "-10px" }}>
                            <ButtonComponent
                                className="mt-auto"
                                name=""
                                iconFront={<Icon.RefreshCw size={16} />}
                                onClick={() => { handlePageChange(1) }}
                            />
                        </div>
                    </div>
                </div>}

                {totalUploadData > 0 && <div className="matching-explanation mx-3 mt-4">
                    <p>We've successfully matched the top {getMatchCandidatesData?.pagination?.total_records || 0} candidates out of the {totalUploadData || 0} submitted profiles for your job position. Review the results to explore the most suitable talent.</p>
                </div>}
                <Row className="pb-3 px-3 match-height" style={{ marginBottom: "3rem" }}>
                    {match_data?.map((item, index) => {
                        return (

                            <Col key={index} md="12" sm='12' className="mt-4 cursor-pointer">
                                <div className="d-flex">
                                    {(item?.job_tracking_status === 'Interest Declined' || item?.job_tracking_status === null || !item?.job_tracking_status) ? <input className="mb-auto" type="checkbox" checked={item?.checked} onChange={(e) => setCheckedChange(e.target.checked, index)} /> : <div className="p-2"></div>}
                                    <div className="bg-white rounded-2 shadow-sm match-candidate h-100 w-100 ms-1 my-auto" >
                                        <div className="p-3 my-auto h-100 ">

                                            <div className="match-candidate-responsive justify-content-between">
                                                <div>
                                                    <div className="d-flex">
                                                        <div>

                                                            {item?.candidate?.profile_photo ? <img
                                                                alt=""
                                                                className="rounded-5 border border-1 my-2"
                                                                src={item?.candidate?.profile_photo || Avatar}
                                                                height="48"
                                                                width="48"
                                                            /> : dummyImage(item?.candidate?.first_name, item?.candidate?.last_name, "", "48px", "16px")}

                                                        </div>
                                                        <div className="d-flex flex-column mx-3 my-auto">
                                                            <span className="fs-20">{firstCap(item?.candidate?.first_name) + " " + firstCap(item?.candidate?.last_name)}</span>


                                                            <span className="designation">{firstCap(item?.candidate?.current_designation) || ""} {item?.candidate?.current_company_name ? `at ${item?.candidate?.current_company_name}` : ''}</span>
                                                        </div>
                                                    </div>
                                                    <div style={{ marginLeft: "64px" }}>
                                                        <div className="d-flex gap-1">
                                                            <div className="skill-tag">{item?.candidate?.experience_years || 0} years</div>
                                                            {item?.candidate?.location && <div className="skill-tag">{item?.candidate?.location || ""}</div>}
                                                            {item?.candidate?.job_type_preference && <div className="skill-tag">{item?.candidate?.job_type_preference || ""}</div>}
                                                        </div>
                                                        <div className="w-100 mt-3 d-flex">
                                                            <div style={{ width: "" }} className="own-select">
                                                                {item?.job_tracking_status === 'Interest Sent' ? <Button
                                                                    className="interview-btn btn-sm"
                                                                    variant="outline-primary"
                                                                    disabled
                                                                >
                                                                    REQUEST SENT
                                                                </Button> : item?.job_tracking_status === 'Interest Declined' ? <Button
                                                                    className="interview-btn btn-sm"
                                                                    variant="outline-primary"
                                                                    disabled
                                                                >
                                                                    Interest Declined
                                                                </Button> : <Button
                                                                    className="interview-btn btn-sm"
                                                                    variant="primary"
                                                                    onClick={() => showInterestClick([{
                                                                        "id": item?.candidate?.id || "",
                                                                        "email": item?.candidate?.email || "",
                                                                        "first_name": item?.candidate?.first_name || "",
                                                                        "last_name": item?.candidate?.last_name || "",
                                                                        "phone_number": item?.candidate?.phone || "",
                                                                        "invitation_for": "job_invite",
                                                                        "job_id": id
                                                                    }])}
                                                                >
                                                                    SHOW INTEREST
                                                                </Button>}

                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-flex flex-wrap gap-3 second-div justify-content-center align-items-center">
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.education_match?.match_percentage || 0} outOf={10} displayOutOf={10} text='Education' color="#10b981" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.experience_match?.match_percentage || 0} outOf={10} displayOutOf={10} text='Experience' color="#10b981" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.location_match?.match_percentage || 0} outOf={10} displayOutOf={10} text='Location' color="#10b981" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.skill_match?.match_percentage || 0} outOf={70} displayOutOf={100} text='Skill' color="#10b981" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <div className="overall-score">
                                                            <div className="overall-score-value">{Math.trunc(Number(item?.relevance_score)) || 0}</div>
                                                            <div className="overall-score-label">Relevance Score</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />
                                            {item?.candidate?.skills?.length > 0 && <div className="mt-2">
                                                <span className="designation-head">Skills</span>
                                                <div className="skills-container">
                                                    {item?.candidate?.skills?.map((skill, i) => i < 7 && <div key={i} className="skill-tag">{skill?.name || skill}</div>)}
                                                </div>
                                            </div>}
                                            {item?.candidate?.match_details?.education_match?.candidate_degrees?.length > 0 && <div className="mt-2">
                                                <span className="designation-head">Education</span>
                                                <div className="skills-container">
                                                    {item?.candidate?.match_details?.education_match?.candidate_degrees?.map((e, i) => <div key={i} className="skill-tag">{e}</div>)}
                                                </div>
                                            </div>}
                                            {item?.candidate?.email && <div className="mt-2">
                                                <span className="designation-head">Email</span>
                                                <div className="skills-container">
                                                    {<div className="skill-tag">{item?.candidate?.email}</div>}
                                                </div>
                                            </div>}
                                            {item?.candidate?.phone && <div className="mt-2">
                                                <span className="designation-head">Phone</span>
                                                <div className="skills-container">
                                                    {<div className="skill-tag">{item?.candidate?.phone}</div>}
                                                </div>
                                            </div>}
                                        </div>
                                    </div>

                                </div>
                            </Col>
                        );
                    })}

                    {match_data?.length === 0 && <div style={{ marginTop: "80px" }} className="d-flex flex-column justify-content-center align-items-center">
                        <img alt="" src={NoFeedback} height={230} />
                        <h6 className="my-4 no-feedback-text">Matching candidates not found!</h6>

                    </div>}
                </Row>


                <div>
                    <CustomPagination
                        totalCount={getMatchCandidatesData?.pagination?.total_records || 0}
                        pageNumber={currentPage}
                        perPage={perPage}
                        handlePageChange={handlePageChange}
                    />

                </div>
            </div>
        </div>
    );
}
