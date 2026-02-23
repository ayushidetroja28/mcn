import * as React from "react";
import { useSelector } from "react-redux";


export const PreviewTemplate23 = React.forwardRef((props, ref) => {
    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props

    const { candidateProfileData } = useSelector((state) => state.auth);

    return (
        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className='resume-template23'>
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
                                <div className="container-resume-23">

                                    <div className="header">
                                        <div className="header-left">
                                            {profile?.name && <h1 id="editable-name" >{profile?.name}</h1>}
                                            {profile?.designation && <h2 id="editable-designation" >{profile?.designation}</h2>}
                                            <div className='d-flex gap-2'>
                                                {profile?.location && <>
                                                    <div className="contact-info" id="editable-location">{profile?.location}</div>
                                                    <div>|</div>
                                                </>}
                                                {profile?.email && <>
                                                    <div className="contact-info" id="editable-email">{profile?.email}</div>
                                                    <div>|</div>
                                                </>}
                                                {profile?.phone && <div className="contact-info" id="editable-phone"> {profile?.phone}</div>}

                                            </div>
                                        </div>

                                    </div>

                                    {(summaryTitle && profile?.summary) && <div className="section">
                                        <div className="section-header" id="editable-summary-title">{summaryTitle}</div>
                                        <div className="summary-text" id='editable-professional-summary' >{profile?.summary}</div>
                                    </div>}

                                    {(technicalSkill?.length > 0 && technicalSkillTitle) && <div className="section">
                                        <div className="section-header" id="editable-techskill-title" >{technicalSkillTitle}</div>
                                        <div className="skills-grid">
                                            {technicalSkill?.map((item, ei) => <>
                                                <span key={ei} className="skill-category">
                                                    <span className='skill-column cursor-pointer skill' id={`popover-${ei}-techskill`} >
                                                        <span id={`editable-techskill-${ei}`} >{item}</span>
                                                    </span>
                                                </span>
                                            </>)}
                                        </div>
                                    </div>}

                                    {(softSkills?.length > 0 && softSkillTitle) && <section className="section">
                                        <div className="section-header" id="editable-softskill-title">{softSkillTitle}</div>

                                        <div className="skills-grid">
                                            {softSkills?.map((item, ei) => <>
                                                <span key={ei} className="skill-category">
                                                    <span className='skill-column cursor-pointer skill' id={`popover-${ei}-softskills`} >
                                                        <span id={`editable-softskill-${ei}`}>{item}</span>
                                                    </span>
                                                </span>
                                            </>)}
                                        </div>

                                    </section>}

                                    {(experienceDetails?.length > 0 && experienceTitle) && <div className="section">
                                        <div className="section-header" id="editable-experience-title" >{experienceTitle}</div>

                                        {experienceDetails?.map((item, ei) => <>
                                            <div className="experience-item cursor-pointer" id={`popover-${ei}-exp`} >
                                                <div className="experience-header">
                                                    <div className='d-flex gap-1'>
                                                        {item?.designation && <>
                                                            <div className="job-title" id={`editable-experience-designation-${ei}`}>{item?.designation}</div>
                                                            <div className="job-title">|</div>
                                                        </>}
                                                        {item?.company_name && <div className="job-title" id={`editable-experience-company-name-${ei}`} >{item?.company_name}</div>}
                                                    </div>
                                                    <div className='d-flex gap-1'>
                                                        {item?.period && <>
                                                            <div className="date-range" id={`editable-experience-period-${ei}`} >{item?.period}</div>
                                                            <div className="date-range">|</div>
                                                        </>}
                                                        {item?.location && <div className="date-range" id={`editable-experience-location-${ei}`}>{item?.location}</div>}

                                                    </div>
                                                </div>
                                                {item?.projects?.map((pro, pi) => <>
                                                    <div className="ms-2">

                                                        {pro?.summary && <ul className="achievements">
                                                            <li style={{ color: "#666666" }} id={`editable-experience-project-summary-${ei}-${pi}`}>{pro?.summary}</li>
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
                                            </div>

                                        </>)}


                                    </div>}

                                    {(educationDetails?.length > 0 && educationTitle) && <div className="section">
                                        <div className="section-header" id="editable-education-title" >{educationTitle}</div>

                                        {educationDetails?.map((item, ei) => <>
                                            <div className="education-item cursor-pointer" id={`popover-${ei}-edu`} >
                                                <div className="education-header">
                                                    <div className='d-flex gap-2'>
                                                        {item?.degree && <>
                                                            <div className="degree" id={`editable-education-degree-${ei}`} >{item?.degree}</div>
                                                            <div className="degree">|</div>
                                                        </>}
                                                        {item?.course && <div className="degree" id={`editable-education-course-${ei}`} >{item?.course}</div>}

                                                    </div>
                                                    {item?.completion_year && <div className="date-range" id={`editable-education-year-${ei}`} >{item?.completion_year}</div>}
                                                </div>
                                                <div className='d-flex gap-2'>
                                                    {item?.university && <>
                                                        <div className="university" id={`editable-education-university-${ei}`} >{item?.university}</div>
                                                        <div className="university">|</div>
                                                    </>}
                                                    {item?.college && <div className="university" id={`editable-education-college-${ei}`} >{item?.college}</div>}

                                                </div>
                                                {item?.country && <div className="education-details" id={`editable-education-country-${ei}`} >{item?.country}
                                                </div>}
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
