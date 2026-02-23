import React, { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom'
import { postPersonalInfo } from '../../../services/slices/personalInfoSlice';
import { professionalSummaryAPI, projectSynopsisAPI } from '../../../services/slices/resumeBuilderSlice';
import ResumeTemplate1 from '../ResumeTemplate1';
import ResumeTemplate2 from '../ResumeTemplate2';
import moment from 'moment';
import LoadingModal from '../../ResumeInterview/Modal/LoadingModal';
import ResumeTemplate3 from '../ResumeTemplate3';
import ResumeTemplate4 from '../ResumeTemplate4';
import ResumeTemplate5 from '../ResumeTemplate5';
import ResumeTemplate21 from '../ResumeTemplate21';
import ResumeTemplate22 from '../ResumeTemplate22';
import ResumeTemplate23 from '../ResumeTemplate23';
import ResumeTemplate24 from '../ResumeTemplate24';
import ResumeTemplate25 from '../ResumeTemplate25';

const ResumeAllTemplate = () => {

    const { id } = useParams();

    const dispatch = useDispatch();
    const { candidateProfileData } = useSelector((state) => state.auth);
    const { response } = useSelector((state) => state?.personalInfo?.data);
    const { jobDescriptionData } = useSelector((state) => state.resumeBuilder);
    const [professionalSummary, setProfessionalSummary] = useState("");
    const [isLoading, setLoading] = useState(true);
    const [visibility, setVisibility] = useState('hidden');
    const apiCall = useRef(false);
    const [experienceTitle, setExperienceTitle] = useState()
    const [experienceDetails, setExperienceDetails] = useState([])
    const [experienceInitDetails, setExperienceInitDetails] = useState([])

    const [technicalSkillTitle, setTechnicalSkillTitle] = useState()
    const [technicalSkill, setTechnicalSkill] = useState([])
    const [technicalSkillInit, setTechnicalSkillInit] = useState([])

    const [softSkillTitle, setSoftSkillTitle] = useState()
    const [softSkills, setSoftSkill] = useState([])
    const [softSkillsInit, setSoftSkillInit] = useState([])

    const [educationTitle, setEducationTitle] = useState()
    const [educationDetails, setEducationDetails] = useState([])
    const [educationInitDetails, setEducationInitDetails] = useState([])

    const [awardTitle, setAwardTitle] = useState()
    const [awards, setAwards] = useState([])
    const [awardsInit, setAwardsInit] = useState([])

    const [externalLinkTitle, setExternalLinkTitle] = useState()
    const [externalLink, setExternalLink] = useState([])
    const [externalLinkInit, setExternalLinkInit] = useState([])

    const [personalDetails, setPersonalDetails] = useState()
    const [profile, setProfile] = useState()
    const [summaryTitle, setSummaryTitle] = useState()

    useEffect(() => {
        const token = localStorage.getItem("token");
        const headers = {
            headers: { Authorization: `Bearer ${token}` },
        };
        dispatch(postPersonalInfo(headers));
    }, []);

    const getProjectList = (project) => {
        let summary = ""
        if (project?.summary) {
            let json_data = JSON.parse(project?.summary);
            summary = json_data?.project_description;
        }
        return dispatch(projectSynopsisAPI({
            "http_method": "POST",
            "route": "project_synopsis",
            "body": {
                "project_name": project?.title || "",
                "project_description": summary
            }
        })).then((proRes) => {
            if (proRes?.data?.statusCode === 200) {
                let pro = JSON.parse(proRes?.data?.body);
                return {
                    // title: pro?.project_name,
                    summary: pro?.refined_description,
                    skills: pro?.technologies_used ? pro?.technologies_used?.split(",") : []
                };
            }
            return null;
        }).catch((error) => {
            console.error("Error fetching project synopsis:", error);
            return null;
        });
    };

    useEffect(() => {
        if (response?.personal_details?.first_name && !apiCall.current) {
            // Start Loader
            setLoading(true);
            apiCall.current = true;
            // addOtherDetails();
            console.log("----------call api");
            dispatch(professionalSummaryAPI({
                "http_method": "POST",
                "route": "professional_summary",
                "body": { "resume_data": response, "job_description": [jobDescriptionData] }
            })).then((res) => {
                if (res?.data?.statusCode === 200) {
                    let mainRes = JSON.parse(res?.data?.body);
                    setProfessionalSummary(mainRes?.professional_summary || "");
                }

                if (response?.experience_details?.work_details?.length > 0) {
                    let companyProjects = response?.experience_details?.work_details?.map((item) => {
                        let location = [item?.city, item?.country, item?.zip_code].filter(Boolean).join(", ");
                        let period = item?.start_date ? moment(String(item?.start_date)).format("MMM YYYY") : "";
                        if (item?.is_current_company === 1) {
                            period += " - Current";
                        } else if (item?.is_current_company === 0 && item?.end_date) {
                            period += " - " + moment(String(item?.end_date)).format("MMM YYYY");
                        }

                        console.log("------pppp-----------", item?.projects);

                        let projectPromises = item?.projects?.map((project) => {
                            return project?.summary ? getProjectList(project) : null;
                        }).filter(Boolean); // Remove null values

                        return Promise.all(projectPromises).then((resolvedProjects) => ({
                            company_name: item?.company_name,
                            designation: item?.designation,
                            location: location,
                            period: period,
                            projects: resolvedProjects.filter(Boolean) // Remove null projects
                        }));
                    });

                    return Promise.all(companyProjects);
                } else {
                    return [];
                }
            }).then((allCompaniesWithProjects) => {
                setExperienceDetails(allCompaniesWithProjects);
                setExperienceInitDetails(allCompaniesWithProjects);

                addOtherDetails();
                console.log("---allCompaniesWithProjects----", allCompaniesWithProjects);
            }).catch((error) => {
                console.error("Error fetching data:", error);
            }).finally(() => {
                setLoading(false);
            });
        }
    }, [response]);



    //experience
    useEffect(() => {
        if (experienceDetails?.length > 0) {
        }
    }, [experienceDetails])

    useEffect(() => {
        if (experienceInitDetails?.length > 0 && document.getElementById(`editable-experience-period-${experienceInitDetails?.length - 1}`)) {

            setExperienceTitle("EXPERIENCE")
            document.getElementById(`editable-experience-title`).innerText = "EXPERIENCE";
            experienceInitDetails?.map((item, ei) => {
                item?.projects?.map((pro, pi) => {
                    // document.getElementById(`editable-experience-project-title-${ei}-${pi}`).innerText = pro?.title || "";
                    document.getElementById(`editable-experience-project-summary-${ei}-${pi}`).innerText = pro?.summary || "";
                    pro?.skills?.map((item, index) => document.getElementById(`editable-experience-project-skills-${ei}-${pi}-${index}`).innerText = item)
                })
                document.getElementById(`editable-experience-designation-${ei}`).innerText = item?.designation || "";
                document.getElementById(`editable-experience-company-name-${ei}`).innerText = item?.company_name || "";
                document.getElementById(`editable-experience-location-${ei}`).innerText = item?.location || "";
                document.getElementById(`editable-experience-period-${ei}`).innerText = item?.period || "";
            })
        }

    }, [experienceInitDetails])

    const setEditableExperience = (ei, name, text) => {
        let a = [...experienceDetails];
        a[ei][name] = text;
        setExperienceDetails(a);
    }
    const setEditableExperienceProject = (ei, name, text, pi, name2) => {
        let a = [...experienceDetails];
        a[ei][name][pi][name2] = text;
        setExperienceDetails(a);
    }
    const setEditableExperienceProjectSkills = (ei, name, text, pi, name2, index) => {
        let a = [...experienceDetails];
        a[ei][name][pi][name2][index] = text;
        setExperienceDetails(a);
    }
    const deleteExp = (index) => {
        let a = [...experienceDetails];
        a.splice(index, 1);
        setExperienceInitDetails(a);
        setExperienceDetails(a);
    }
    const addExp = (index) => {
        let a = [...experienceDetails];
        a.splice(index + 1, 0, {
            "company_name": "",
            "designation": "",
            "location": "",
            "period": "",
            "projects": [
                {
                    "summary": "",

                }
            ]
        });

        setExperienceInitDetails(a);
        setExperienceDetails(a);
    }



    const addOtherDetails = () => {
        setPersonalDetails(response?.personal_details);

        let techTemp = [];
        if (response?.technical_skills?.skill?.length > 0) {
            techTemp = [...response?.technical_skills?.skill?.map((item) => item?.name)];
        }
        if (response?.technical_skills?.user_skills?.length > 0) {
            techTemp = [...response?.technical_skills?.user_skills?.map((item) => item?.name)];
        }
        setTechnicalSkill(techTemp);
        setTechnicalSkillInit(techTemp);

        if (response?.softskills?.softskills?.length > 0) {
            let tempSoft = response?.softskills?.softskills?.split(",");
            setSoftSkill(tempSoft);
            setSoftSkillInit(tempSoft);
        }

        if (response?.educational_details?.length > 0) {
            let a = [];
            response?.educational_details?.map((item) => {
                a.push({ degree: item?.degree === 'Other Degree' ? item?.otherDegree || "" : item?.degree || "", course: item?.course === 'Other Course' ? item?.otherCourse || "" : item?.course || "", university: item?.university === 'Other University' ? item?.otherUniversity || "" : item?.university || "", college: item?.college === 'Other College' ? item?.otherCollege || "" : item?.college || "", completion_year: item?.completion_year || "", country: item?.country || "" })
            })
            setEducationDetails(a);
            setEducationInitDetails(a);
        }

        if (response?.external_links?.length > 0) {
            let a = [];
            (response?.external_links)?.map((item) => {
                a.push({ link: item?.link })
                // a.push({ link: item?.link, type: item?.type })
            })
            setExternalLink(a);
            setExternalLinkInit(a);
        }

        if (response?.achievements?.awards?.length > 6) {
            let a = [];
            JSON.parse(response?.achievements?.awards)?.map((item) => {
                a.push({ award_name: item?.award_name || "", received_on: item?.received_on || "" })
            })
            setAwards(a);
            setAwardsInit(a);
        }

    }

    //personal details
    useEffect(() => {
        if (personalDetails?.first_name) {
            let profile = {};
            profile.name = (personalDetails?.first_name + " " + personalDetails?.last_name)
            document.getElementById(`editable-name`).innerText = personalDetails?.first_name + " " + personalDetails?.last_name;

            profile.email = (personalDetails?.email)
            document.getElementById(`editable-email`).innerText = personalDetails?.email || "";

            profile.phone = (personalDetails?.phone)
            document.getElementById(`editable-phone`).innerText = personalDetails?.phone || "";

            let location = "";
            if (personalDetails?.address?.city) {
                location += personalDetails?.address?.city + ", "
            } if (personalDetails?.address?.country) {
                location += personalDetails?.address?.country + ", "
            } if (personalDetails?.address?.zip_code) {
                location += personalDetails?.address?.zip_code
            }

            profile.location = (location);
            document.getElementById(`editable-location`).innerText = location;

            setSummaryTitle("SUMMARY")
            document.getElementById(`editable-summary-title`).innerText = "SUMMARY";

            profile.summary = professionalSummary
            document.getElementById(`editable-professional-summary`).innerText = professionalSummary || "";

            profile.designation = candidateProfileData?.current_designation || "";
            document.getElementById(`editable-designation`).innerText = candidateProfileData?.current_designation || "";
            setProfile(profile);

        }
    }, [personalDetails])

    // technical Skill
    useEffect(() => {
        if (technicalSkillInit?.length > 0 && document.getElementById(`editable-techskill-${technicalSkillInit?.length - 1}`)) {
            setTechnicalSkillTitle("TECHNICAL SKILL")
            document.getElementById(`editable-techskill-title`).innerText = "TECHNICAL SKILL";
            technicalSkillInit?.map((item, ei) => {
                document.getElementById(`editable-techskill-${ei}`).innerText = item;
            })
        }
    }, [technicalSkillInit])
    const setEditableTechSkill = (ei, text) => {
        let a = [...technicalSkill];
        a[ei] = text;
        setTechnicalSkill(a);
    }
    const deleteTechSkill = (index) => {
        let a = [...technicalSkill];
        a.splice(index, 1);
        setTechnicalSkillInit(a);
        setTechnicalSkill(a);
    }
    const addTechSkill = (index) => {
        let a = [...technicalSkill];
        a.splice(index + 1, 0, "");
        setTechnicalSkillInit(a);
        setTechnicalSkill(a);
    }

    // soft skill
    useEffect(() => {
        if (softSkillsInit?.length > 0 && document.getElementById(`editable-softskill-${softSkillsInit?.length - 1}`)) {
            setSoftSkillTitle("SOFT SKILL")
            document.getElementById(`editable-softskill-title`).innerText = "SOFT SKILL";
            softSkillsInit?.map((item, ei) => {
                document.getElementById(`editable-softskill-${ei}`).innerText = item;
            })
        }
    }, [softSkillsInit])
    const setEditableSoftSkill = (ei, text) => {
        let a = [...softSkills];
        a[ei] = text;
        setSoftSkill(a);
    }
    const deleteSoftSkill = (index) => {
        let a = [...softSkills];
        a.splice(index, 1);
        setSoftSkillInit(a);
        setSoftSkill(a);
    }
    const addSoftSkill = (index) => {
        let a = [...softSkills];
        a.splice(index + 1, 0, "");
        setSoftSkillInit(a);
        setSoftSkill(a);
    }

    // education
    useEffect(() => {
        if (educationInitDetails?.length > 0 && document.getElementById(`editable-education-country-${educationInitDetails?.length - 1}`)) {
            setEducationTitle("EDUCATION")
            document.getElementById(`editable-education-title`).innerText = "EDUCATION";
            educationInitDetails?.map((item, ei) => {
                document.getElementById(`editable-education-degree-${ei}`).innerText = item?.degree || "";
                document.getElementById(`editable-education-course-${ei}`).innerText = item?.course || "";
                document.getElementById(`editable-education-university-${ei}`).innerText = item?.university || "";
                document.getElementById(`editable-education-college-${ei}`).innerText = item?.college || "";
                document.getElementById(`editable-education-year-${ei}`).innerText = item?.completion_year || "";
                document.getElementById(`editable-education-country-${ei}`).innerText = item?.country || "";
            })
        }

    }, [educationInitDetails])
    const setEditableEducation = (ei, name, text) => {
        let a = [...educationDetails];
        a[ei][name] = text;
        setEducationDetails(a);
    }
    const deleteEducation = (index) => {
        let a = [...educationDetails];
        a.splice(index, 1);
        setEducationInitDetails(a);
        setEducationDetails(a);
    }
    const addEducation = (index) => {
        let a = [...educationDetails];
        a.splice(index + 1, 0, { degree: "", course: "", university: "", college: "", completion_year: "", country: "" });
        setEducationInitDetails(a);
        setEducationDetails(a);
    }

    // achievements    
    useEffect(() => {
        if (awardsInit?.length > 0 && document.getElementById(`editable-award-received-${awardsInit?.length - 1}`)) {
            setAwardTitle("ACHIEVEMENTS")
            document.getElementById(`editable-award-title`).innerText = "ACHIEVEMENTS";
            awardsInit?.map((item, ei) => {
                document.getElementById(`editable-award-name-${ei}`).innerText = item?.award_name || "";
                document.getElementById(`editable-award-received-${ei}`).innerText = item?.received_on || "";
            })
        }
    }, [awardsInit])
    const setEditableAward = (ei, name, text) => {
        let a = [...awards];
        a[ei][name] = text;
        setAwards(a);
    }
    const deleteAward = (index) => {
        let a = [...awards];
        a.splice(index, 1);
        setAwardsInit(a);
        setAwards(a);
    }
    const addAward = (index) => {
        let a = [...awards];
        a.splice(index + 1, 0, { award_name: "", received_on: "" });
        setAwardsInit(a);
        setAwards(a);
    }


    // externalLink
    useEffect(() => {
        if (externalLinkInit?.length > 0 && document.getElementById(`editable-link-name-${externalLinkInit?.length - 1}`)) {
            setExternalLinkTitle("LINKS")
            document.getElementById(`editable-link-title`).innerText = "LINKS";
            externalLinkInit?.map((item, ei) => {
                document.getElementById(`editable-link-name-${ei}`).innerText = item?.link || "";
                // document.getElementById(`editable-link-type-${ei}`).innerText = item?.type;
            })
        }
    }, [externalLinkInit])
    const setEditableLink = (ei, name, text) => {
        let a = [...externalLink];
        a[ei][name] = text;
        setExternalLink(a);
    }
    const deleteLink = (index) => {
        let a = [...externalLink];
        a.splice(index, 1);
        setExternalLinkInit(a);
        setExternalLink(a);
    }
    const addLink = (index) => {
        let a = [...externalLink];
        a.splice(index + 1, 0, { link: "" });
        setExternalLinkInit(a);
        setExternalLink(a);
    }

    useEffect(() => {
        if (isLoading) {
            setVisibility('hidden');
        } else {
            setVisibility('visible');
        }
    }, [isLoading])

    return (
        <div>
            {isLoading && <> <LoadingModal modal={isLoading} setModal={setLoading} text={["In the works.", "Unleashing AI power.", "Hold on tight."]} />
            </>}
            {!isLoading && <div style={{ visibility: "visible" }}>
                {id === "1" ? <>
                    <ResumeTemplate1
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : id === "2" ? <>
                    <ResumeTemplate2
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : id === "3" ? <>
                    <ResumeTemplate3
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : id === "4" ? <>
                    <ResumeTemplate4
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : id === "5" ? <>
                    <ResumeTemplate5
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : id === "21" ? <>
                    <ResumeTemplate21
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : id === "22" ? <>
                    <ResumeTemplate22
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : id === "23" ? <>
                    <ResumeTemplate23
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : id === "24" ? <>
                    <ResumeTemplate24
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : id === "25" ? <>
                    <ResumeTemplate25
                        profile={profile} setSummaryTitle={setSummaryTitle} setProfile={setProfile} summaryTitle={summaryTitle}

                        experienceTitle={experienceTitle} experienceDetails={experienceDetails} setEditableExperience={setEditableExperience} setEditableExperienceProject={setEditableExperienceProject} setEditableExperienceProjectSkills={setEditableExperienceProjectSkills} deleteExp={deleteExp} addExp={addExp} setExperienceTitle={setExperienceTitle}

                        technicalSkillTitle={technicalSkillTitle} setTechnicalSkillTitle={setTechnicalSkillTitle} technicalSkill={technicalSkill} setEditableTechSkill={setEditableTechSkill} deleteTechSkill={deleteTechSkill} addTechSkill={addTechSkill}

                        softSkillTitle={softSkillTitle} setSoftSkillTitle={setSoftSkillTitle} softSkills={softSkills} setEditableSoftSkill={setEditableSoftSkill} deleteSoftSkill={deleteSoftSkill} addSoftSkill={addSoftSkill}

                        educationTitle={educationTitle} setEducationTitle={setEducationTitle} educationDetails={educationDetails} setEditableEducation={setEditableEducation} deleteEducation={deleteEducation} addEducation={addEducation}

                        awardTitle={awardTitle} setAwardTitle={setAwardTitle} awards={awards} setEditableAward={setEditableAward} deleteAward={deleteAward} addAward={addAward}

                        externalLinkTitle={externalLinkTitle} setExternalLinkTitle={setExternalLinkTitle} externalLink={externalLink} setEditableLink={setEditableLink} deleteLink={deleteLink} addLink={addLink}
                    />
                </> : <></>}
            </div>}
        </div>
    )
}

export default ResumeAllTemplate