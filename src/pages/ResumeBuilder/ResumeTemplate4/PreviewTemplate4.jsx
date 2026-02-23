import * as React from "react";


export const PreviewTemplate4 = React.forwardRef((props, ref) => {
    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props

    return (
        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className='resume-template4'>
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
                    <div id="main-resume-data" className="resume-renderer-page browser-resume-page browserResumePage ">
                        <div className='resume-page-wrapper'>
                            <div style={{ position: "relative", zIndex: "2" }}>
                                <div className="resume-container4">
                                    <div className="left-section">
                                        {profile?.name && <h2 id="editable-name">{profile?.name}</h2>}

                                        {(technicalSkill?.length > 0 && technicalSkillTitle) && <div className="skills-title">
                                            <h3 id="editable-techskill-title">{technicalSkillTitle}</h3>
                                            {technicalSkill?.map((item, ei) => <>
                                                <span key={ei}>
                                                    <span id={`popover-${ei}-techskill`} className='cursor-pointer '>
                                                        <span className='position-relative'>
                                                            <span id={`editable-techskill-${ei}`} className='skills'>
                                                                {item}
                                                            </span>
                                                        </span>
                                                    </span>
                                                </span>
                                            </>)}
                                        </div>}
                                        {(softSkills?.length > 0 && softSkillTitle) && <div className="skills-title">
                                            <h3 id="editable-softskill-title">{softSkillTitle}</h3>
                                            {softSkills?.map((item, ei) => <>
                                                <span key={ei}>
                                                    <span id={`popover-${ei}-softskills`} className='cursor-pointer position-relative'>
                                                        <span id={`editable-softskill-${ei}`} className='skills'>{item}
                                                        </span>
                                                    </span>
                                                </span>
                                            </>)}
                                        </div>}

                                        {(awards?.length > 0 && awardTitle) && <div className="key-achievements">
                                            <h3 id="editable-award-title">{awardTitle}</h3>
                                            {awards?.map((item, ei) => <>
                                                <div id={`popover-${ei}-awards`}>
                                                    <div className='cursor-pointer mb-1'>
                                                        {item?.award_name && <p id={`editable-award-name-${ei}`} style={{ fontWeight: "700" }}>
                                                            {item?.award_name}
                                                        </p>}
                                                        {(item?.received_on && item?.award_name) && <p className='left-section-sub' id={`editable-award-received-${ei}`}>{item?.received_on}</p>}
                                                    </div>
                                                </div>
                                            </>)}
                                        </div>}
                                        {(externalLink?.length > 0 && externalLinkTitle) && <div className="key-achievements">
                                            <h3 id="editable-link-title" >{externalLinkTitle}</h3>
                                            {externalLink?.map((item, ei) => item?.link && <>
                                                <div id={`popover-${ei}-links`}>
                                                    <div className='cursor-pointer mb-1'>
                                                        <p className='left-section-sub' id={`editable-link-name-${ei}`}>{item?.link}</p>
                                                    </div>
                                                </div>
                                            </>)}

                                        </div>}

                                    </div>
                                    <div className="right-section">
                                        {profile?.designation && <div className="title" id="editable-designation">{profile?.designation}</div>}
                                        <div className='d-flex gap-1'>
                                            {profile.email && <>
                                                <div className='contact-info'>
                                                    ✉
                                                </div>
                                                <div className="contact-info" id="editable-email">{profile.email}</div>
                                            </>}
                                            {profile.phone && <>
                                                <div className='contact-info d-flex'>| </div>
                                                <div className='contact-info d-flex'>📞</div>
                                                <div className="contact-info" id="editable-phone">{profile.phone}</div>
                                            </>}
                                            {profile.location && <>
                                                <div className='contact-info d-flex'>| </div>
                                                <div className='contact-info d-flex'>📍</div>
                                                <div className="contact-info" id="editable-location">{profile.location}</div>
                                            </>}
                                        </div>
                                        {(summaryTitle && profile?.summary) && <div className="summary">
                                            <h3 id="editable-summary-title">{summaryTitle}</h3>
                                            {profile.summary && <div className='description' id='editable-professional-summary'>{profile.summary}</div>}
                                        </div>}
                                        {(experienceDetails?.length > 0 && experienceTitle) && <div className="experience">
                                            <h3 id="editable-experience-title">{experienceTitle}</h3>

                                            {experienceDetails?.map((item, ei) => <>
                                                {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", height: "6px" }}><div className=""></div></div>}
                                                <div id={`popover-${ei}-exp`}>
                                                    <div className='cursor-pointer'>
                                                        <div className='d-flex justify-content-between'>
                                                            {item?.designation && <div className='exp-designation' id={`editable-experience-designation-${ei}`} >{item?.designation}</div>}
                                                            {item?.period && <div className='exp-period-location' id={`editable-experience-period-${ei}`}>{item?.period}</div>}
                                                        </div>
                                                        <div className='d-flex justify-content-between mt-1'>
                                                            {item?.company_name && <div className='exp-company-name' id={`editable-experience-company-name-${ei}`} style={{ color: "#313131", fontSize: "16px" }}>{item?.company_name}</div>}
                                                            {item?.location && <div className='exp-period-location' id={`editable-experience-location-${ei}`}>{item?.location}</div>}
                                                        </div>
                                                        {item?.projects?.map((pro, pi) => <>
                                                            <div className='d-flex flex-column mt-1'>
                                                                {pro?.summary && <div className='description' id={`editable-experience-project-summary-${ei}-${pi}`}>{pro?.summary}</div>}
                                                                <div className='mt-1'>
                                                                    <ul>
                                                                        {pro?.skills?.map((skill, index) => skill && <>
                                                                            <li className='exp-skill' id={`editable-experience-project-skills-${ei}-${pi}-${index}`} >{skill}</li>
                                                                        </>)}
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </>)}
                                                    </div>
                                                </div>
                                            </>)}
                                        </div>}
                                        {(educationDetails?.length > 0 && educationTitle) && <div className="education">
                                            <h3 id="editable-education-title">{educationTitle}</h3>
                                            {educationDetails?.map((item, ei) => <>
                                                {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", height: "6px" }}><div className=""></div></div>}

                                                <div id={`popover-${ei}-edu`}>
                                                    <div className='cursor-pointer'>
                                                        <div className='d-flex justify-content-between'>
                                                            {item?.degree && <div className='exp-designation' id={`editable-education-degree-${ei}`}>{item?.degree}</div>}
                                                            {item?.completion_year && <div className='exp-period-location' id={`editable-education-year-${ei}`} >{item?.completion_year}</div>}
                                                        </div>
                                                        <div className='d-flex gap-1 mt-1'>
                                                            {item?.course && <div className='exp-designation' id={`editable-education-course-${ei}`} >{item?.course}</div>}
                                                        </div>
                                                        <div className='d-flex justify-content-between mt-1'>
                                                            {item?.university && <div className='exp-company-name' id={`editable-education-university-${ei}`}>{item?.university}</div>}

                                                            {item?.country && <div className='exp-period-location' id={`editable-education-country-${ei}`}>{item?.country}</div>}
                                                        </div>
                                                        <div className='d-flex gap-1 mt-1'>
                                                            {item?.college && <div className='exp-company-name' id={`editable-education-college-${ei}`}>{item?.college}</div>}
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
        </div>
    );
});
