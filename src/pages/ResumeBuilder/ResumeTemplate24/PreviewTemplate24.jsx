import * as React from "react";
import { useSelector } from "react-redux";


export const PreviewTemplate24 = React.forwardRef((props, ref) => {
    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props

    const { candidateProfileData } = useSelector((state) => state.auth);

    return (
        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className='resume-template24'>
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
                                <div className="container-resume-24 d-flex">
                                    <div className="sidebar-resume">
                                        {candidateProfileData?.profile_photo && <img className="profile-circle" src={candidateProfileData?.profile_photo} />}
                                        <div className="contact-info">
                                            <h2 className="section-title">Contact</h2>
                                            {profile?.email && <div className="contact-item" id="editable-email" >{profile?.email}</div>}
                                            {profile?.location && <div className="contact-item" id="editable-location">{profile?.location}</div>}
                                            {profile?.phone && <div className="contact-item" id="editable-phone">{profile?.phone}</div>}
                                        </div>

                                        {(technicalSkill?.length > 0 && technicalSkillTitle) && <div className="skills-section">
                                            <h2 className="section-title" id="editable-techskill-title" >{technicalSkillTitle}</h2>
                                            <ul className="skills-list">
                                                {technicalSkill?.map((item, ei) => <>
                                                    <li key={ei} >
                                                        <span className='cursor-pointer' id={`popover-${ei}-techskill`} >
                                                            <span id={`editable-techskill-${ei}`}>{item}</span>
                                                        </span>
                                                    </li>
                                                </>)}
                                            </ul>
                                        </div>}

                                        {(softSkills?.length > 0 && softSkillTitle) && <div className="skills-section">
                                            <h2 className="section-title" id="editable-softskill-title">{softSkillTitle}</h2>
                                            <ul className="skills-list">
                                                {softSkills?.map((item, ei) => <>
                                                    <li key={ei}>
                                                        <span className='cursor-pointer ' id={`popover-${ei}-softskills`}>
                                                            <span id={`editable-softskill-${ei}`}>{item}</span>
                                                        </span>
                                                    </li>
                                                </>)}
                                            </ul>
                                        </div>}
                                    </div>

                                    <div className="main-content">
                                        <div className="main-header">
                                            {profile?.name && <h2 className="name" id="editable-name" >{profile?.name}</h2>}
                                            {profile?.designation && <div className="job-title" id="editable-designation">{profile?.designation}</div>}
                                        </div>

                                        {(summaryTitle && profile?.summary) && <div className="main-section">
                                            <h2 className="main-section-title" id="editable-summary-title" >{summaryTitle}</h2>
                                            <p className="about-text" id='editable-professional-summary' >{profile?.summary}</p>
                                        </div>}

                                        {(experienceDetails?.length > 0 && experienceTitle) && <div className="main-section">
                                            <h2 className="main-section-title" id="editable-experience-title" >{experienceTitle}</h2>
                                            {experienceDetails?.map((item, ei) => <>
                                                <div className="experience-item cursor-pointer" id={`popover-${ei}-exp`}>

                                                    {item?.designation && <div className='d-flex gap-1'>
                                                        <div className="job-position" id={`editable-experience-designation-${ei}`} >{item?.designation}</div>
                                                    </div>}
                                                    <div className='d-flex gap-1'>
                                                        {item?.company_name && <>
                                                            <div className="company-period" id={`editable-experience-company-name-${ei}`}>{item?.company_name}</div>
                                                            <div className="company-period">|</div>
                                                        </>}
                                                        {item?.period && <div className="company-period" id={`editable-experience-period-${ei}`}>{item?.period}</div>}

                                                    </div>
                                                    {item?.location && <div className="company-period" id={`editable-experience-location-${ei}`}>{item?.location}</div>}
                                                    {item?.projects?.map((pro, pi) => <>
                                                        <div className="ms-2">

                                                            {pro?.summary && <ul className="job-description">
                                                                <li style={{ color: "#666666" }} id={`editable-experience-project-summary-${ei}-${pi}`} >{pro?.summary}</li>
                                                            </ul>}
                                                            {pro?.skills?.length > 0 && <p className='d-flex'>
                                                                <span className="bolded">Skills: </span>
                                                                <div className='d-flex flex-nowrap ms-1'>
                                                                    {pro?.skills?.map((item, index) => <>
                                                                        <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`} >{item}</div>
                                                                        {index !== (pro?.skills?.length - 1) && <div className='me-1'>,</div>}
                                                                    </>)}
                                                                </div>
                                                            </p>}
                                                        </div>
                                                    </>)}
                                                </div>
                                            </>)}
                                        </div>}

                                        {(educationDetails?.length > 0 && educationTitle) && <div className="main-section">
                                            <h2 className="main-section-title" id="editable-education-title" >{educationTitle}</h2>

                                            {educationDetails?.map((item, ei) => <>

                                                <div className="education-item cursor-pointer" id={`popover-${ei}-edu`}>
                                                    <div className='d-flex justify-content-between'>
                                                        <div className='d-flex gap-2'>
                                                            {item?.degree && <>
                                                                <div className="degree" id={`editable-education-degree-${ei}`} >{item?.degree}</div>
                                                                <div className="degree">|</div>
                                                            </>}
                                                            {item?.course && <div className="degree" id={`editable-education-course-${ei}`}>{item?.course}</div>}
                                                        </div>
                                                        {item?.completion_year && <div className="company-period" id={`editable-education-year-${ei}`}>{item?.completion_year}</div>}

                                                    </div>
                                                    <div className='d-flex justify-content-between'>
                                                        <div className='d-flex gap-2'>
                                                            {item?.university && <>
                                                                <div className="job-description" id={`editable-education-university-${ei}`} >{item?.university}</div>
                                                                <div className="job-description">|</div>
                                                            </>}
                                                            {item?.college && <div className="job-description" id={`editable-education-college-${ei}`} >{item?.college}</div>}

                                                        </div>
                                                        {item?.country && <div className="job-description" id={`editable-education-country-${ei}`} >{item?.country}
                                                        </div>}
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
        </div>
    );
});
