import * as React from "react";


export const PreviewTemplate5 = React.forwardRef((props, ref) => {
    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props

    return (
        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className='resume-template5'>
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
                <div style={{ position: "relative" }}>
                    <div id="main-resume-data" className="resume-renderer-page browser-resume-page browserResumePage ">
                        <div className='resume-page-wrapper'>
                            <div style={{ position: "relative", zIndex: "2" }}>
                                <div className="resume-container5">
                                    <div className="leftPanel">
                                        <div className="details">
                                            <div className="item bottomLineSeparator">
                                                <h2>
                                                    CONTACT
                                                </h2>
                                                <div className="smallText">
                                                    {profile.phone && <p id="editable-phone">{profile.phone}</p>}
                                                    {profile.email && <p id="editable-email">{profile.email}</p>}
                                                    {profile.location && <p id="editable-location">{profile.location}</p>}
                                                </div>
                                            </div>
                                            {(externalLink?.length > 0 && externalLinkTitle) && <div className="item bottomLineSeparator">
                                                <h2 id="editable-link-title">{externalLinkTitle}</h2>
                                                {externalLink?.map((item, ei) => item?.link && <>
                                                    <div id={`popover-${ei}-links`}>
                                                        <div className='mb-1'>
                                                            <p id={`editable-link-name-${ei}`}>{item?.link}</p>
                                                        </div>
                                                    </div>
                                                </>)}
                                            </div>}
                                            {(technicalSkill?.length > 0 && technicalSkillTitle) && <div className="item bottomLineSeparator">
                                                <h2 id="editable-techskill-title">{technicalSkillTitle}</h2>
                                                <div className="smallText">
                                                    {technicalSkill?.map((item, ei) => <>
                                                        <span key={ei}>
                                                            <span id={`popover-${ei}-techskill`}>
                                                                <div>
                                                                    <span id={`editable-techskill-${ei}`}>{item}</span>
                                                                </div>
                                                            </span>
                                                        </span>
                                                    </>)}
                                                </div>
                                            </div>}
                                            {(softSkills?.length > 0 && softSkillTitle) && <div className="item bottomLineSeparator">
                                                <h2 id="editable-softskill-title">{softSkillTitle}</h2>
                                                <div className="smallText">
                                                    {softSkills?.map((item, ei) => <>
                                                        <span key={ei}>
                                                            <span id={`popover-${ei}-softskills`}>
                                                                <div>
                                                                    <span id={`editable-softskill-${ei}`}>{item}</span>
                                                                </div>
                                                            </span>
                                                        </span>
                                                    </>)}
                                                </div>
                                            </div>}
                                            {(awards?.length > 0 && awardTitle) && <div className="item bottomLineSeparator">
                                                <h2 id="editable-award-title">{awardTitle}</h2>
                                                <div className="smallText">
                                                    {awards?.map((item, ei) => <>
                                                        <span key={ei}>
                                                            <span id={`popover-${ei}-awards`} className='cursor-pointer skill'>
                                                                <div className="d-flex flex-column">
                                                                    {item?.award_name && <span id={`editable-award-name-${ei}`} style={{ fontWeight: "700" }}>{item?.award_name}</span>}
                                                                    {(item?.received_on && item?.award_name) && <span id={`editable-award-received-${ei}`}>{item?.received_on}</span>}
                                                                </div>
                                                            </span>
                                                        </span>
                                                    </>)}
                                                </div>
                                            </div>}
                                        </div>

                                    </div>
                                    <div className="rightPanel">
                                        <div>
                                            {profile?.name && <h1 id="editable-name">{profile?.name}</h1>}
                                            {profile?.designation && <div className="smallText">
                                                <h3 id="editable-designation">{profile?.designation}</h3>
                                            </div>}
                                        </div>
                                        {(summaryTitle && profile?.summary) && <div className='mt-1'>
                                            <h2 className="bottomLineWhiteSeparator" id="editable-summary-title">{summaryTitle}</h2>
                                            {profile.summary && <div className="smallText">
                                                <p id='editable-professional-summary'>{profile.summary}</p>
                                            </div>}
                                        </div>}
                                        {(experienceDetails?.length > 0) && <div className="workExperience mt-2">
                                            <h2 className="bottomLineWhiteSeparator" id="editable-experience-title">{experienceTitle}</h2>
                                            <ul>
                                                {experienceDetails?.map((item, ei) => <>
                                                    <li id={`popover-${ei}-exp`}>
                                                        <div className='cursor-pointer'>
                                                            <div>
                                                                <div className="jobPosition">
                                                                    {item?.designation && <span className="bolded" style={{ fontSize: "16px" }} id={`editable-experience-designation-${ei}`}>{item?.designation}</span>}
                                                                    {item?.period && <span id={`editable-experience-period-${ei}`}>{item?.period}</span>}
                                                                </div>
                                                                <div className="jobPosition">
                                                                    <div className='projectName bolded'>
                                                                        {item?.company_name && <span style={{ color: "#666666" }} id={`editable-experience-company-name-${ei}`}>{item?.company_name}</span>}
                                                                    </div>
                                                                    {item?.location && <span id={`editable-experience-location-${ei}`}>{item?.location}</span>}
                                                                </div>
                                                                {item?.projects?.map((pro, pi) => <>
                                                                    <div className="smallText ms-2">
                                                                        {pro?.summary && <ul>
                                                                            <li style={{ color: "#666666" }} id={`editable-experience-project-summary-${ei}-${pi}`}>{pro?.summary}</li>
                                                                        </ul>}
                                                                        {pro?.skills?.length > 0 && <p className='d-flex'>
                                                                            <span className="bolded">Skills: </span>
                                                                            <div className='d-flex flex-nowrap ms-1'>
                                                                                {pro?.skills?.map((skill, index) => skill && <>
                                                                                    <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`}>{skill}</div>
                                                                                    {index !== (pro?.skills?.length - 1) && <div className='me-1'>,</div>}
                                                                                </>)}
                                                                            </div>
                                                                        </p>}
                                                                    </div>
                                                                </>)}

                                                            </div>
                                                        </div>
                                                    </li>
                                                </>)}

                                            </ul>
                                        </div>}
                                        {(educationDetails?.length > 0 && educationTitle) && <div className="workExperience mt-1">
                                            <h2 className="bottomLineWhiteSeparator" id="editable-education-title">{educationTitle}</h2>
                                            <ul>
                                                {educationDetails?.map((item, ei) => <>
                                                    <li id={`popover-${ei}-edu`}>
                                                        <div className='cursor-pointer'>
                                                            <div>
                                                                <div className="jobPosition">
                                                                    {item?.degree && <span className="bolded" id={`editable-education-degree-${ei}`}>{item?.degree}</span>}
                                                                    {item?.completion_year && <span id={`editable-education-year-${ei}`}>{item?.completion_year}</span>}
                                                                </div>
                                                                {item?.course && <div className="projectName bolded">
                                                                    <span id={`editable-education-course-${ei}`}>{item?.course}</span>
                                                                </div>}
                                                                <div className="smallText">
                                                                    <div className="jobPosition">
                                                                        {item?.university && <p className="bolded" id={`editable-education-university-${ei}`} >{item?.university}</p>}
                                                                        {item?.country && <p id={`editable-education-country-${ei}`}>{item?.country}</p>}
                                                                    </div>
                                                                    {item?.college && <div className="projectName bolded">
                                                                        <p id={`editable-education-college-${ei}`}>{item?.college}</p>
                                                                    </div>}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </li>
                                                </>)}
                                            </ul>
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
