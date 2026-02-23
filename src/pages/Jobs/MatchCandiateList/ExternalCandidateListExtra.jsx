import { useEffect, useState } from "react";
import pdfToText from "react-pdftotext";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Badge, Col, Label, Row } from "reactstrap";
import { Avatar, NoFeedback } from "../../../assets";
import CircleProgressWithRange from "../../../components/FeedbackCircleProgress/CircleProgressWithRange";
import CustomPagination from "../../../components/Table/CustomTable";
import { saveResumeDataAPI, textGenerateAPI } from "../../../services/slices/authSlice";
import { addExternalCandidateAPI, getMatchCandidates } from "../../../services/slices/jobSlice";
import { dummyImage, firstCap, groqConfig, groqQuery, groqQueryUrl, normalConfig, readFileAsync } from "../../../utils/utils";
import LoadingModal from "../../ResumeInterview/Modal/LoadingModal";
import '../index.scss';
const { v4: uuidv4 } = require("uuid");

export default function ExternalCandidateListExtra() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    // const id = location.search.replaceAll("?id=", "");
    const { id } = useParams();

    const { matchCandidateFilter, getMatchCandidatesData } = useSelector((state) => state.job);

    const [match_data, setMatchData] = useState([]);
    const [perPage, setPerPage] = useState(12);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        if (getMatchCandidatesData?.matching_candidates) {
            let a = [];
            getMatchCandidatesData?.matching_candidates?.map((item) => {
                a.push({
                    "checked": false,
                    "candidate": {
                        "id": item?.candidate?.id,
                        "first_name": item?.candidate?.first_name,
                        "last_name": item?.candidate?.last_name,
                        "profile_photo": item?.candidate?.profile_photo,
                        'current_designation': item?.candidate?.current_designation,
                        'current_company_name': item?.candidate?.current_company,
                        "skills": item?.candidate?.skills,
                        "experience_years": item?.candidate?.experience_years || 0,
                        "location": item?.candidate?.location,
                        "job_type_preference": item?.candidate?.job_type_preference || "",
                        "match_details": item?.candidate?.match_details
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



    const [loading, setIsLoading] = useState(false);

    const userSkill = (resumeSoftskill) => {
        let a = [];
        if (resumeSoftskill?.length > 0) {
            resumeSoftskill?.map((item) => {
                a.push({ name: item, level: "", experence: "" });
            })
        }
        return a?.length === 0 ? null : a;
    }
    const getAllInfo = (text, file) => {
        return new Promise(async (resolve, reject) => {
            try {
                setTimeout(async () => {
                    // const [profileData, resumeUrl] = await Promise.all([
                    const [profileData] = await Promise.all([
                        getProfileInfo(text),
                        // updateResumeonS3(file[0])
                    ]);

                    if (profileData === 429) {
                        toast.error("Rate limit reached for model `llama-3.3-70b-versatile`");
                        return reject(new Error("Rate limit reached"));
                    }

                    let profile = JSON.parse(profileData);
                    let payload = {
                        "is_external_user": true,
                        "email": profile?.personalInfo?.email,
                        "phone_number": profile?.personalInfo?.contact?.replaceAll("-", ""),
                        "details": profile,
                        "resume_url": ""
                    };

                    dispatch(saveResumeDataAPI(payload)).then((mainRes) => {
                        if (mainRes?.data?.statusCode === 200) {
                            let education = profile?.education?.map((item) => ({
                                education_id: uuidv4(),
                                result_type: item?.cgpa ? "GPA" : "Percentage",
                                gpa: item?.cgpa || item?.percentage || 0,
                                completion_year: item?.completionYear || "",
                                university: "Other University",
                                degree: "Other Degree",
                                otherUniversity: item?.university || "",
                                otherDegree: item?.degree || "",
                                major: item?.major || "",
                                college: item?.college || "",
                                grade: item?.grade || "",
                            }));

                            let profilePayload = {
                                "job_id": id,
                                "recruiter_id": localStorage.getItem("user_id"),
                                "title": profile?.personalInfo?.title || "",
                                "first_name": profile?.personalInfo?.name?.split(" ")?.[0] || "",
                                "last_name": profile?.personalInfo?.name?.split(" ")?.[1] || "",
                                "skill": userSkill(profile?.technicalSkills),
                                "relevant_experience": profile?.personalInfo?.totalExperienceYears || 0,
                                "educational_details": education,
                                "profile_photo": "",
                                "current_designation": "",
                                "experience_details": [],
                                "job_profile": [],
                                "city": profile?.personalInfo?.location?.place,
                                "email": profile?.personalInfo?.email,
                                "mobile": profile?.personalInfo?.contact?.replaceAll("-", "")
                            };

                            dispatch(addExternalCandidateAPI(profilePayload)).then((profileRes) => {
                                resolve(); // **Resolve when all processing is complete**
                            })
                        } else {
                            resolve();
                            // toast.error(mainRes?.data?.error || "Error from API side!");
                            // reject(new Error(mainRes?.data?.error || "API error"));
                        }
                    })
                    // .catch(reject);
                }, 3000);
            } catch (error) {
                // reject(error);
            }
        });
    };

    const changePDF = async (file) => {
        try {
            let text;
            if (file.type.includes("pdf")) {
                text = await pdfToText(file);
                if (!text) throw new Error("Failed to extract text from PDF");
            } else if (file.type.includes("document")) {
                const base64 = await new Promise((res) => {
                    const reader = new FileReader();
                    reader.addEventListener('load', () => {
                        res(reader.result.split("base64,")[1]);
                    });
                    reader.readAsDataURL(file);
                });

                const res = await dispatch(textGenerateAPI({
                    "file_type": "docx",
                    "base64_string": base64
                }));

                if (res?.data?.statusCode !== 200) throw new Error("Failed to extract text from document");
                text = res?.data?.message;
            } else {
                throw new Error("Please upload only PDF or Word resume!");
            }

            return getAllInfo(text, [file]); // **Return the Promise to track completion**
        } catch (error) {
            console.error(error.message);
            toast.error(error.message);
            throw error; // **Propagate error to stop further execution**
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

    const processResumes = async (fileArray) => {

        try {
            for (const file of fileArray) {
                await changePDF(file);
            }
        } catch (error) {
            console.error("Stopping uploads due to error:", error.message);
        } finally {
            dispatch(getMatchCandidates(getPayload(matchCandidateFilter, currentPage)));
            setIsLoading(false);
            toast.success("AI has done its work. We have the best matched candidates.")
        }
    };


    return (
        <div className="create-jobs-container">
            {loading && <LoadingModal modal={loading} setModal={setIsLoading} text={["In the works.", "Unleashing AI power.", "Hold on tight."]} />}

            <div className="my-jobs-container" style={{ padding: "10px" }}>
                <div className="d-flex justify-content-end align-items-end">

                    <label
                        htmlFor="profilePic"
                        className="cursor-pointer"
                    >
                        <Label className="form-Label"></Label>
                        <div className="position-relative">
                            <div className='d-flex'>
                                <div className='text-white bg-primary px-1 py-2 rounded-1'>
                                    UPLOAD RESUME
                                </div>
                            </div>
                        </div>
                        <input
                            hidden
                            type="file"
                            name='profilePic'
                            id='profilePic'
                            accept="pdf/*"
                            placeholder="Select resume"
                            multiple={true}
                            onChange={(e) => {
                                if (Array.from(e.target.files).length > 15) {
                                    e.preventDefault();
                                    alert(`Cannot upload files more than ${15}`);
                                    return;
                                } else {
                                    setIsLoading(true);
                                    const files = e.target.files;
                                    processResumes(files);
                                }
                            }}

                        />
                    </label>


                </div>

                <Row className="pb-3 px-3 match-height" style={{ marginBottom: "3rem" }}>
                    {match_data?.map((item, index) => {
                        return (

                            <Col key={index} md="12" sm='12' className="mt-4 cursor-pointer">
                                <div className="d-flex">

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
                                                                height="36"
                                                                width="36"
                                                            /> : dummyImage(item?.candidate?.first_name, item?.candidate?.last_name, "", "36px", "12px")}

                                                        </div>
                                                        <div className="d-flex flex-column mx-3 my-auto">
                                                            <span className="fs-16">{firstCap(item?.candidate?.first_name) + " " + firstCap(item?.candidate?.last_name)}</span>
                                                            <span className="designation">{firstCap(item?.candidate?.current_designation) || ""} {item?.candidate?.current_company_name ? `at ${item?.candidate?.current_company_name}` : ''}</span>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex gap-1">
                                                        <Badge pill color="info">{item?.candidate?.experience_years || 0} years</Badge>
                                                        <Badge pill color="success">{item?.candidate?.location || ""}</Badge>
                                                        <Badge pill color="warning">{item?.candidate?.job_type_preference || ""}</Badge>

                                                    </div>
                                                    {/* <div className="mt-2">
                          {item?.candidate?.skills?.map((skill, i) => <TextRounded key={i} text={skill.skill} />)}

                        </div> */}
                                                    <div className="mt-2">
                                                        {item?.candidate?.skills?.map((skill, i) => <Badge className="me-1" pill color="primary">{skill?.skill}</Badge>)}
                                                    </div>


                                                </div>
                                                <div className="d-flex flex-wrap gap-3 second-div">
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.education_match?.match_percentage || 0} outOf={10} displayOutOf={10} text='Education' color="#1f6bd9" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.experience_match?.match_percentage || 0} outOf={10} displayOutOf={10} text='Experience' color="#1f6bd9" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.location_match?.match_percentage || 0} outOf={10} displayOutOf={10} text='Location' color="#1f6bd9" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.skill_match?.match_percentage || 0} outOf={70} displayOutOf={100} text='Skill' color="#1f6bd9" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.relevance_score || 0} outOf={100} displayOutOf={100} text='Relevance Score' color="#13c72c" />
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />
                                            {item?.candidate?.skills?.length > 0 && <div className="mt-2 d-flex gap-1 flex-wrap">
                                                <span className="designation">Skills: </span>
                                                {item?.candidate?.skills?.map((skill, i) => <Badge className="me-1" pill color="primary">{skill?.name}</Badge>)}
                                            </div>}
                                            {item?.candidate?.match_details?.education_match?.candidate_degrees?.length > 0 && <div className="mt-2 d-flex gap-1  flex-wrap">
                                                <span className="designation">Education: </span>
                                                {item?.candidate?.match_details?.education_match?.candidate_degrees?.map((e, i) => <Badge className="me-1" pill color="secondary">{e}</Badge>)}
                                            </div>}
                                            {item?.candidate?.email && <div className="mt-2 d-flex gap-1  flex-wrap">
                                                <span className="designation">Email: </span>
                                                {<Badge className="me-1" pill color="info">{item?.candidate?.email}</Badge>}
                                            </div>}
                                            {item?.candidate?.phone && <div className="mt-2 d-flex gap-1  flex-wrap">
                                                <span className="designation">Phone: </span>
                                                {<Badge className="me-1" pill color="info">{item?.candidate?.phone}</Badge>}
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
