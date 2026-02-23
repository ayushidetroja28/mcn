import moment from "moment";
import React, { useEffect, useState } from "react";
import pdfToText from "react-pdftotext";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Col, Input, Row } from "reactstrap";
import { apiUserProfile } from "../../../../../axiosCommon";
import { apiUrl } from "../../../../../constants/apiUrl";
import { softSkillAPI, textGenerateAPI } from "../../../../../services/slices/authSlice";
import LoadingModal from "../../../../ResumeInterview/Modal/LoadingModal";
import ProfileInfoModal from "./ProfileInfoModal";
const { v4: uuidv4 } = require("uuid");

const UploadResume = (props) => {
    const { errors, values, handleChange, setFieldValue } = props;

    const [loading, setIsLoading] = useState(false);
    const { softSkillData } = useSelector((state) => state?.auth);
    const [profileInfo, setProfileInfo] = useState([]);
    const [profileInfoModal, setProfileInfoModal] = useState(false);

    const dispatch = useDispatch();

    useEffect(() => {
        // dispatch(softSkillAPI());
    }, [])

    // let apiTechSkill = props.subSkill;
    // console.log("------api----", apiTechSkill);

    // const valuesArray1 = apiTechSkill.flatMap(subArray => subArray.map(item => item.value));

    // const techSkill = (resumeTechskill) => {
    //     let a = [];
    //     resumeTechskill?.map((item) => {
    //         let main = item.split(".")?.[0];
    //         valuesArray1?.map((item2) => {
    //             let main2 = item2.split("_")?.[0];
    //             if (main.startsWith(main2) || main == main2) {
    //                 a.push(item2);
    //             }
    //         })
    //     })
    //     let skill = []
    //     let skill_experience = []
    //     a.map((data) => {
    //         skill.push({
    //             "id": data?.split("_")?.[1],
    //             "name": data?.split("_")?.[0],
    //             "level": 1
    //         })
    //         skill_experience.push({
    //             "id": data?.split("_")?.[1],
    //             "name": data?.split("_")?.[0],
    //             "experence": "0-2"
    //         })
    //     })
    //     return [skill, skill_experience]
    // }

    const softSkill = (resumeSoftskill) => {
        let a = "";
        if (resumeSoftskill?.length > 0) {
            a = resumeSoftskill.join(", ")
        }
        return a?.length === 0 ? null : a.toString();
    }
    // const softSkill = (resumeSoftskill) => {
    //     let a = [];
    //     if (softSkillData?.length > 0 && resumeSoftskill?.length > 0) {
    //         resumeSoftskill?.map((item) => {
    //             softSkillData?.map((item2) => {
    //                 if (item.startsWith(item2?.name) || item2?.name.startsWith(item) || item == item2?.name) {
    //                     a.push(item2?.name);
    //                 }
    //             })
    //         })
    //     }
    //     return a?.length === 0 ? null : a.toString();
    // }
    const userSkill = (resumeSoftskill) => {
        let a = [];
        if (resumeSoftskill?.length > 0) {
            resumeSoftskill?.map((item) => {
                a.push({ name: item, level: "", experence: "" });
            })
        }
        return a?.length === 0 ? null : a;
    }

    function createDateFromString(dateStr) {
        // Check if dateStr is in the format "MM/YYYY"
        if (/^\d{2}\/\d{4}$/.test(dateStr)) {
            // Prepend "01/" to indicate the first day of the month
            dateStr = `01/${dateStr}`;
        } else if (/^[A-Za-z]+ \d{4}$/.test(dateStr)) {
            // If the format is "Month YYYY", no changes are needed
            // JavaScript should be able to parse this directly
            // Optionally, you can prepend "01 " to set it to the first of the month
            dateStr = `01 ${dateStr}`;
        }
        // Attempt to create a Date object with the modified string
        let date = new Date(dateStr);

        // Check if the date is valid
        if (isNaN(date.getTime())) {
            return 'Invalid Date';
        } else {
            return date;
        }
    }

    const groqQueryUrl = "https://api.groq.com/openai/v1/chat/completions"
    const groqConfig = {
        headers: {
            'Authorization': `Bearer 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`
        }
    };
    const groqQuery = (text) => (
        {
            "max_tokens": 3000,
            "messages": [{
                "role": "system",
                "content": "JSON"
            }, {
                "role": "user", "content": `You are a precise resume data extractor. Your task is to analyze the provided resume and extract specific information into a structured JSON format. Follow these guidelines strictly:

        1. Extract data for the following fields:
        - Personal Information (name, location, contact, email, total experience)
        - Technical Skills
        - Soft Skills
        - Social Links
        - Education
        - Work Experience
        - Awards
        - Patents

        2. Use the exact key names provided in the JSON structure below.

        3. If information for a field is not found, use "null" as the value.

        4. For lists (e.g., skills, education, experience), always use an array format, even if there's only one item.

        5. Ensure all dates are in the format "YYYY/MM/DD" (e.g., "2023/02/01").

        6. For ongoing experiences or education, use "Present" as the end date.

        7. Calculate total experience in years based on the earliest start date to the current date or latest end date.

        8. For Awards:
        - Extract the full name of the award
        - Capture the exact date if available, otherwise use the year
        - Include the city and country where the award was received
        - If zip code or certificate URL is not mentioned, use null

        9. For Patents:
        - Extract the full patent number
        - Identify the status as 'Granted', 'Pending', or 'Under Review'
        - Capture the issuing authority (e.g., USPTO, EPO)
        - Include the validity year if mentioned
        - Extract the assignee name

        10. For Projects:
        - Extract projects from the work experience and also from the separate "projects" section if   available.
        - If a project is done without any company experience, extract it as a separate experience with the company name as null.
        - Extract the project name, description, and URL if available.

        11. For Education: 
        - Extract the major/specialization for each degree 
        - Include the full name of the university 
        - Extract the college name separately. If the college name isn't explicitly mentioned, use the university name as the college name 
        - Include grade information (Distinction, First class, Second Class etc.) if given.  

        12. For Work Experience: 
        - Extract the designation and role in the company 
        - Include the company's location details (city, country, zip code) if available

        13. For extracting title (salutation/honorific): - Look for standard honorifics: Mr., Mrs., Miss, Ms., Dr. - Extract ONLY these specific titles - do not extract professional designations - Check name section for prefixed titles - If no explicit title is found, set as null - Do not infer title based on gender or name - Do not include professional titles like "Software Engineer" or "Manager" Valid titles are ONLY: - Mr. - Mrs. - Miss - Ms.

        14. Be thorough and accurate in extracting all available information.

        Return the data in the following JSON structure only, without any additional text:

        {
        "personalInfo": {
            "name": "",
            "gender": "", 
            "title": "",
            "location": {
            "place": "",
            "country": "",
            "zipCode": ""
            },
            "contact": "",
            "email": "",
            "totalExperienceYears": null,
            "currentDomain": "",
            "currentSubdomain": ""
        },
        "technicalSkills": [],
        "softSkills": [],
        "socialLinks": {
            "linkedin": "",
            "github": "",
            "twitter": "",
            "other": []
        },
        "education": [
            {
            "degree": "",
            "university": "",
            "cgpa": null,
            "percentage": null,
            "completionYear": null,
            "major":"",
            "college":"",
            "grade":"",
            }
        ],
        "experience": [
            {
            "company": "",
            "designation": "",
            "role": "",
            "location": { 
                "city": "", 
                "country": "", 
                "zipCode": "" 
            },
            "location": "",
            "startDate": "",
            "endDate": "",
            "role": "",
            "projects": [
                {
                "name": "",
                "description": "",
                "url": "",
                "role": "",
                "skillsUsed": []
                }
            ]
            }
        ],
        "awards": [
            {
            "certificate": "",
            "award_name": "",
            "received_on": "",
            "zip_code": "",
            "city": "",
            "country": ""
            }
        ],
        "patents": [
            {
            "number": "",
            "assignee": "",
            "status": "",
            "issued_by": "",
            "validity": ""
            }
        ]
        }

        Ensure the output is a valid JSON object. Double-check the structure and formatting before returning the result.

        Now, extract information from the following resume:

        
        Resume:
        "${text}"`
            }], "model": process.env.REACT_APP_GROQ_MODAL_PROFILE,
            "response_format": {
                "type": "json_object"
            },
            "stop": null,
            "stream": false,
            "temperature": 0.2,
            "top_p": 1
        }
    )
    const getProfileInfo = async (text) => {
        const response = await fetch(groqQueryUrl, { method: 'POST', headers: groqConfig.headers, body: JSON.stringify(groqQuery(text)) });
        if (response.status === 200) {
            const data = await response.json();
            return data?.choices?.[0]?.message?.content;
        } else {
            return null;
        }
    }

    const getAllInfo = (text, file) => {
        let a = [{ key: "Personal Info", value: false }, { key: "Technical Skill", value: false }, { key: "Soft Skill", value: false }, { key: "Experience", value: false }, { key: "Eduction", value: false }, { key: "Awards", value: false }, { key: "Patents", value: false }];
        setTimeout(async () => {
            const [profileData] = await Promise.all([getProfileInfo(text)]);
            let profile = JSON.parse(profileData);
            let education = [];
            let experience = [];
            let skill = [];
            let skill_experience = [];
            let userSkills = [];
            let awards = [];
            let patents = [];
            let softskills = "";
            if (profile?.personalInfo) {
                a[0].value = true;
                setFieldValue("city", profile?.personalInfo?.location?.place || "")
                setFieldValue("country", profile?.personalInfo?.location?.country || "")
                setFieldValue("zipCode", profile?.personalInfo?.location?.zipCode || "")
                setFieldValue("experience", profile?.personalInfo?.totalExperienceYears || "")
            }
            if (profile?.technicalSkills) {
                a[1].value = true;
                skill = []
                skill_experience = []
                userSkills = userSkill(profile?.technicalSkills)
            }
            console.log("-----profile------", profile);

            if (profile?.softSkills) {
                a[2].value = true;
                softskills = softSkill(profile?.softSkills)
            }
            if (profile?.experience?.length > 0) {
                a[3].value = true;
            }
            if (profile?.education?.length > 0) {
                a[4].value = true;
            }
            if (profile?.awards?.length > 0) {
                a[5].value = true;
            }
            if (profile?.patents?.length > 0) {
                a[6].value = true;
            }
            profile?.education?.map((item) => {
                education.push({
                    education_id: uuidv4(),
                    result_type: item?.cgpa ? "GPA" : "",
                    gpa: (item?.cgpa === "null" || item?.cgpa === null) ? 0 : (item?.percentage === "null" || item?.percentage === null) ? 0 : (item?.cgpa || item?.percentage || 0),
                    completion_year: item?.completionYear,
                    university: "Other University",
                    degree: "Other Degree",
                    otherUniversity: item?.university || "",
                    otherDegree: item?.degree || "",
                    major: item?.major || "",
                    college: item?.college || "",
                    grade: item?.grade || "",
                })
            })
            profile?.experience?.map((item) => {
                let project = [];
                item?.projects?.map((p) => {
                    project.push({
                        title: p?.name,
                        summary: p?.description,
                        desc: p?.description,
                        role: p?.role,
                        project_url: p?.url,
                    })
                })
                experience.push({
                    "exp_id": uuidv4(),
                    "company_name": item?.company || "",
                    "start_date": moment(createDateFromString(item?.startDate)).format("YYYY/MM/DD"),
                    "end_date": (item?.endDate) === "Present" ? moment(new Date()).format("YYYY/MM/DD") : (item?.endDate) === "Current" ? moment(new Date()).format("YYYY/MM/DD") : moment(createDateFromString(item?.endDate)).format("YYYY/MM/DD"),
                    "designation": item?.designation,
                    "is_current_company": item?.endDate === "Present" ? 1 : item?.endDate === "Current" ? 1 : 0,
                    "role": item?.role,
                    "city": item?.location?.city,
                    "country": item?.location?.country,
                    "zip_code": item?.location?.zipCode,
                    "projects": project,
                })
            })
            profile?.awards?.map((item) => {
                awards.push({
                    award_id: uuidv4(),
                    award_add_type: "ENTER_MANUALLY",
                    award_name: (item?.award_name === "null" || item?.award_name === null) ? '' : item?.award_name,
                    received_on: (item?.received_on === "null" || item?.received_on === null) ? '' : (moment(item?.received_on).format('MMM yyyy') === 'Invalid date' ? '' : moment(item?.received_on).format('MMM yyyy')),
                    zip_code: (item?.zip_code === "null" || item?.zip_code === null) ? '' : item?.zip_code,
                    city: (item?.city === "null" || item?.city === null) ? '' : item?.city,
                    country: (item?.country === "null" || item?.country === null) ? '' : item?.country,
                })
            })
            profile?.patents?.map((item) => {
                patents.push({
                    patent_id: uuidv4(),
                    patent_no: (item?.number === "null" || item?.number === null) ? '' : item?.number,
                    validity: (item?.validity === "null" || item?.validity === null) ? '' : (moment(item?.validity).format('MMM yyyy') === 'Invalid date' ? '' : moment(item?.validity).format('MMM yyyy')),
                    assignee: (item?.assignee === "null" || item?.assignee === null) ? '' : item?.assignee,
                    status: (item?.status === "null" || item?.status === null) ? '' : item?.status,
                    issued_by: (item?.issued_by === "null" || item?.issued_by === null) ? '' : item?.issued_by,
                })
            })
            const payload = {
                educational_details: education,
                experience_details: {
                    work_details: experience,
                },
                softskills: softskills,
                technical_skills: {
                    skill: skill?.length === 0 ? [] : skill,
                    skill_experience: skill_experience?.length === 0 ? [] : skill_experience,
                    user_skills: userSkills,
                },
                achievements: {
                    awards: awards,
                    patents: patents,
                },
            };

            try {
                const res = await apiUserProfile.post(apiUrl.USER_PROFILE, payload);
                const data1 = res?.data;
                setProfileInfo(a);
                if (data1.statusCode === 200) {
                    setIsLoading(false);
                    setProfileInfoModal(true);
                } else {
                    setIsLoading(false);
                    toast.error(data1?.errorMessage || "Error from lambda function!")
                }
            } catch (error) {
                setIsLoading(false);
                toast.error(error?.response?.data?.msg || "Error from lambda function!")
                const statusCode = error?.response?.status;
                if (statusCode === 401) {
                    if (window.location.search) {
                        localStorage.setItem("last_path", window.location.pathname + window.location.search);
                    } else {
                        localStorage.setItem("last_path", window.location.pathname);
                    }
                    window.location = `/signin`;

                }
            }
        }, 1000);
    }
    const changeResume = async (file) => {
        if (file[0].type.includes("pdf")) {
            pdfToText(file[0]).then(async (text) => {
                getAllInfo(text, file);
            }).catch((error) => {
                console.error("Failed to extract text from pdf")
                return null;
            })

        } else if (file[0].type.includes("document")) {
            // setIsLoading(false);
            // toast.error("Please upload only pdf or word resume!")
            const base64 = await new Promise((res) => {
                const reader = new FileReader();
                reader.addEventListener('load', () => {
                    res(reader.result.split("base64,")[1])
                });
                reader.readAsDataURL(file[0]);
            });
            dispatch(textGenerateAPI({
                "file_type": "docx",
                "base64_string": base64
            })).then((res) => {
                if (res?.data?.statusCode === 200) {
                    getAllInfo(res?.data?.message, file);
                } else {
                    console.error("Failed to extract text from pdf");
                }
            })
            // console.log("-----a--", base64);
        } else {

            setIsLoading(false);
            toast.error("Please upload only pdf or word resume!")
        }

    }

    return (
        <>
            {loading && <LoadingModal modal={loading} setModal={setIsLoading} text="Extracting profile details" />}
            {profileInfoModal && <ProfileInfoModal modal={profileInfoModal} text={profileInfo} setModal={setProfileInfoModal} />}
            <div className='pt-4 profile-add-div mt-5'>
                <div className='step-header'>Upload Your Resume</div>
                <div className='step-sub-header mt-1'>{`Please upload your resume in PDF format`}</div>
                <Row className="mt-5">
                    <Col sm="6">
                        <Input
                            type="file"
                            name='resume'
                            id='resume'
                            accept="*/*"
                            placeholder="Select Resume"
                            onChange={(e) => {
                                if (e.target.files?.length > 0) {
                                    setIsLoading(true);
                                    changeResume(e.target.files);
                                }
                            }}
                        />
                    </Col>
                </Row>
            </div>
        </>
    )
}

export default UploadResume