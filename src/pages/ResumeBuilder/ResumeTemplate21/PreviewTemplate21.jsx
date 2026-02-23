import * as React from "react";
import { useSelector } from "react-redux";


export const PreviewTemplate21 = React.forwardRef((props, ref) => {
    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props

    const { candidateProfileData } = useSelector((state) => state.auth);

    return (
        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className='resume-template21'>
                {/* <link
                    disabled
                    rel="stylesheet"
                    href="../index.scss"
                /> */}
                <style type="text/css" media="print">
                    {/* {`@page {
                        size: A4 portrait;
                        margin: 2rem 0rem 2rem 0rem !important;
                    }
                    ::-webkit-scrollbar {
                        height: 0px;
                        width: 0px;
                    }`} */}
                </style>
                {/* <link href="./index.scss" rel="stylesheet" /> */}
                <div style={{ position: "relative" }}>
                    <div id="main-resume-data" className="resume-renderer-page browser-resume-page browserResumePage " style={{ padding: "10px 50px 20px" }}>
                        <div className='resume-page-wrapper'>
                            <div style={{ position: "relative", zIndex: "2" }}>
                                <div className="container-resume-21">
                                    <div className="header">
                                        {candidateProfileData?.profile_photo && <img className="profile-circle" src={candidateProfileData?.profile_photo} />}
                                        {profile?.name && <div className="name" id="editable-name" placeHolder="Full Name">{profile?.name}</div>}
                                        <div className='d-flex justify-content-center align-items-center mt-1'>
                                            <div className='d-flex gap-2'>
                                                {profile?.phone && <>📞 <div className="contact-info" id="editable-phone" placeHolder="Mobile">{profile?.phone}</div></>}
                                                {profile?.email && <>✉ <a className="contact-info" id="editable-email" placeHolder="Email" >{profile?.email}</a></>}
                                                {profile?.designation && <>👤 <div className="contact-info" id="editable-designation" placeHolder="The role you are applying for?">{profile?.designation}</div></>}
                                                {profile?.location && <>📍 <div className="contact-info" id="editable-location" placeHolder="Location" >{profile?.location}</div></>}
                                            </div>

                                        </div>

                                    </div>

                                    {(summaryTitle && profile?.summary) && <div className="section">
                                        <div className="section-title" id="editable-summary-title" placeHolder="Professional Summary">{summaryTitle}</div>
                                        {profile.summary && <div className="summary-text" id='editable-professional-summary' placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting." >
                                            {profile.summary}
                                        </div>}
                                    </div>}

                                    {(technicalSkill?.length > 0 && technicalSkillTitle) && <div className="section">
                                        <div className="section-title" id="editable-techskill-title" placeHolder="SKILLS" >{technicalSkillTitle}</div>
                                        <div className="smallText">
                                            {technicalSkill?.map((item, ei) => <>
                                                <span key={ei}>

                                                    <span id={`popover-${ei}-techskill`} className='cursor-pointer skill'>
                                                        <div>
                                                            <span id={`editable-techskill-${ei}`} placeHolder="Skill" >{item}</span>
                                                        </div>
                                                    </span>
                                                </span>
                                            </>)}
                                        </div>
                                    </div>}
                                    {(softSkills?.length > 0 && softSkillTitle) && <div className="section">
                                        <div className='section-title' id="editable-softskill-title" placeHolder="SOFT SKILLS" >{softSkillTitle}</div>
                                        <div className="smallText">
                                            {softSkills?.map((item, ei) => <>
                                                <span key={ei}>

                                                    <span id={`popover-${ei}-softskills`} className='cursor-pointer skill'>
                                                        <div>
                                                            <span id={`editable-softskill-${ei}`} placeHolder="Skill" className='skills' >{item}</span>
                                                        </div>
                                                    </span>
                                                </span>
                                            </>)}
                                        </div>
                                    </div>}

                                    {(experienceDetails?.length > 0 && experienceTitle) && <div className="section mt-2">
                                        <div className="section-title" id="editable-experience-title" placeHolder="Work Experience">{experienceTitle}</div>

                                        {
                                            experienceDetails?.map((item, ei) => <>
                                                <div className="job-entry cursor-pointer" id={`popover-${ei}-exp`}>
                                                    <div className="job-header">
                                                        <div className='d-flex gap-1'>
                                                            {item?.designation && <><div className="job-title" id={`editable-experience-designation-${ei}`}>{item?.designation}</div>
                                                                <div className="job-title">|</div></>}
                                                            {item?.company_name && <div className="job-title" id={`editable-experience-company-name-${ei}`}>{item?.company_name}</div>}
                                                        </div>
                                                        <div className='d-flex gap-1'>
                                                            {item?.period && <>
                                                                <div className="job-dates" id={`editable-experience-period-${ei}`}>{item?.period}</div>
                                                                <div className="job-dates">|</div>
                                                            </>}
                                                            {item?.location && <div className="job-dates" id={`editable-experience-location-${ei}`}>{item?.location}</div>}

                                                        </div>
                                                    </div>
                                                    {item?.projects?.map((pro, pi) => <>
                                                        <div className="smallText ms-2">
                                                            {pro?.summary && <ul>
                                                                <li style={{ color: "#666666" }} id={`editable-experience-project-summary-${ei}-${pi}`} >{pro?.summary}</li>
                                                            </ul>}
                                                            {pro?.skills?.length > 0 && <p className='d-flex'>
                                                                <span className="bolded">Skills: </span>
                                                                <div className='d-flex flex-nowrap ms-1'>
                                                                    {pro?.skills?.map((item, index) => <>
                                                                        <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`}>{item}</div>
                                                                        {index !== (pro?.skills?.length - 1) && <div className='me-1'>,</div>}
                                                                    </>)}
                                                                </div>
                                                            </p>}
                                                        </div>
                                                    </>)}
                                                    {/* <ul className="job-responsibilities">
                                                            <li>Developed and maintained firmware for embedded systems using C and C++.</li>
                                                            <li>Collaborated with hardware engineers to ensure seamless integration of software and hardware components.</li>
                                                            <li>Optimized code for performance and resource efficiency.</li>
                                                            <li>Conducted thorough testing and debugging to ensure system reliability.</li>
                                                        </ul> */}
                                                </div>

                                            </>)
                                        }

                                    </div>}

                                    {(educationDetails?.length > 0 && educationTitle) && <div className="section mt-1">
                                        <div className="section-title" id="editable-education-title" placeHolder="Education" >{educationTitle}</div>

                                        {educationDetails?.map((item, ei) => <>
                                            <div className="education-entry" id={`popover-${ei}-edu`} >
                                                <div className='cursor-pointer'>
                                                    <div className="education-header">
                                                        <div className='d-flex gap-1'>
                                                            {item?.degree && <>
                                                                <div className="degree" id={`editable-education-degree-${ei}`}>{item?.degree}</div>
                                                                <div className="degree">in</div>
                                                            </>}
                                                            {item?.course && <div className="degree" id={`editable-education-course-${ei}`}>{item?.course}</div>}

                                                        </div>
                                                        {item?.completion_year && <div className="education-dates" id={`editable-education-year-${ei}`}>{item?.completion_year}</div>}
                                                    </div>
                                                    <div className="education-header mt-1">
                                                        <div className='d-flex gap-1'>
                                                            {item?.university && <>
                                                                <div className="education-description" id={`editable-education-university-${ei}`}>{item?.university}</div>
                                                                <div className="education-description">|</div>
                                                            </>}
                                                            {item?.college && <div className="education-description" id={`editable-education-college-${ei}`}>{item?.college}</div>}
                                                        </div>
                                                        {item?.country && <div className="education-description" id={`editable-education-country-${ei}`} >{item?.country}</div>}
                                                    </div>

                                                </div>
                                            </div>
                                        </>)}

                                    </div>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
});
