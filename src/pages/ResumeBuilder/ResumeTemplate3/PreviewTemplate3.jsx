import * as React from "react";


export const PreviewTemplate3 = React.forwardRef((props, ref) => {
    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props

    return (
        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className='resume-template3'>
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
                                <div className="container-resume-3">
                                    <div className="header">
                                        {profile?.name && <h1 id="editable-name" placeHolder="Full Name">{profile?.name}</h1>}
                                        {profile?.designation && <p id="editable-designation" placeHolder="The role you are applying for?">{profile?.designation}</p>}
                                        <div className='d-flex justify-content-center align-items-center gap-1'>
                                            {profile.location && <p id="editable-location">{profile.location}</p>}
                                            {profile.phone && "|"}
                                            {profile.phone && <p id="editable-phone" className="info-text editable-field">{profile.phone}</p>}
                                            {profile.email && "|"}
                                            {profile.email && <p id="editable-email" placeHolder="Email">{profile.email}</p>}
                                        </div>
                                    </div>
                                    {(summaryTitle && profile?.summary) && <div className="section">
                                        <h2 id="editable-summary-title" placeHolder="Professional Summary">{summaryTitle}</h2>
                                        {profile.summary && <p id='editable-professional-summary' style={{ color: "#313131" }} placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting.">{profile.summary}</p>}
                                    </div>}
                                    {(experienceDetails?.length > 0 && experienceTitle) && <div className="section">
                                        <h2 id="editable-experience-title" placeHolder="Work Experience" className="editable-field">{experienceTitle}</h2>
                                        {experienceDetails?.map((item, ei) => <>
                                            {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", height: "6px" }}><div className=""></div></div>}
                                            <div id={`popover-${ei}-exp`}>
                                                <div className='cursor-pointer'>
                                                    <div className='d-flex justify-content-between'>
                                                        <div className='d-flex gap-1'>
                                                            {item?.designation && <p id={`editable-experience-designation-${ei}`} className="job-title mb-0" placeHolder="Title" style={{ color: "#313131", fontSize: "16px" }}>{item?.designation}</p>}
                                                            <div className='d-flex gap-1'>
                                                                {item?.company_name && <p className='mb-0' style={{ color: "#313131", fontSize: "16px" }}>-</p>}
                                                                {item?.company_name && <p id={`editable-experience-company-name-${ei}`} className="job-title mb-0" placeHolder="Company Name" style={{ color: "#313131", fontSize: "16px" }}>{item?.company_name}</p>}
                                                            </div>
                                                        </div>
                                                        <div className='d-flex gap-2'>
                                                            {item?.period && <span id={`editable-experience-period-${ei}`} className="job-period" placeHolder="Date period">{item?.period}
                                                            </span>}
                                                            {item?.location && <div>|</div>}
                                                            {item?.location && <div id={`editable-experience-location-${ei}`} className="job-period" placeHolder="Location">{item?.location}
                                                            </div>}

                                                        </div>
                                                    </div>
                                                    {item?.projects?.map((pro, pi) => <>
                                                        <div className='mt-1 ms-2'>

                                                            {pro?.summary && <div className="editable-field-wrapper relative">
                                                                <div id={`editable-experience-project-summary-${ei}-${pi}`} className="editable-field-highlights text-field editable-field" placeHolder="Project Summary" style={{ fontSize: "14px", lineHeight: "18px", color: "#313131", marginTop: "4px" }}>{pro?.summary}
                                                                </div>
                                                            </div>}
                                                            <ul>
                                                                {pro?.skills?.map((skill, index) => skill && <>
                                                                    <li>
                                                                        <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`} className="editable-field-highlights text-field editable-field" placeHolder="Project Skill" style={{ fontSize: "13px", lineHeight: "16px", color: "#666666", marginTop: "4px" }}>{skill}</div>
                                                                    </li>
                                                                </>)}
                                                            </ul>
                                                        </div>
                                                    </>)}
                                                </div>
                                            </div>
                                        </>)}
                                    </div>}
                                    {(educationDetails?.length > 0 && educationTitle) && <div className="section">
                                        <h2 id="editable-education-title" placeHolder="Education">{educationTitle}</h2>
                                        {educationDetails?.map((item, ei) => <>
                                            {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", height: "6px" }}><div className=""></div></div>}
                                            <div id={`popover-${ei}-edu`}>
                                                <div className='cursor-pointer'>
                                                    <div className='d-flex justify-content-between'>
                                                        <div className='d-flex gap-1'>
                                                            {item?.degree && <div className='d-flex gap-1'>
                                                                <div id={`editable-education-degree-${ei}`} className="job-title" placeHolder="Degree" >{item?.degree}
                                                                </div>
                                                            </div>}
                                                            {item?.course && <div>-</div>}
                                                            {item?.course && <div className='d-flex gap-1'>
                                                                <div id={`editable-education-course-${ei}`} className="job-title editable-field" placeHolder="Field of Study">{item?.course}
                                                                </div>
                                                            </div>}
                                                        </div>
                                                        <div className='d-flex gap-1'>
                                                            <div className='d-flex'>
                                                                <div className="d-flex">
                                                                    {item?.completion_year && <div id={`editable-education-year-${ei}`} className="job-period" placeHolder="Complation year">{item?.completion_year}
                                                                    </div>}
                                                                    {item?.country && <div>,</div>}
                                                                </div>
                                                            </div>
                                                            {item?.country && <div className="d-flex gap-1">
                                                                <div id={`editable-education-country-${ei}`} className="job-period" placeHolder="Country">{item?.country}
                                                                </div>
                                                            </div>}
                                                        </div>
                                                    </div>
                                                    <div className='d-flex gap-1'>
                                                        {item?.university && <div className="d-flex gap-1">
                                                            <div id={`editable-education-university-${ei}`} className="editable-field" placeHolder="University" style={{ fontSize: "12px", lineHeight: "17px", color: "#666666", marginTop: "4px", fontWeight: "500" }}>{item?.university}
                                                            </div>
                                                        </div>}
                                                        {item?.college && <div className="my-auto">-</div>}
                                                        {item?.college && <div className="d-flex gap-1">
                                                            <div id={`editable-education-college-${ei}`} className="editable-field" placeHolder="College" style={{ fontSize: "12px", lineHeight: "17px", color: "#666666", marginTop: "4px", fontWeight: "500" }}>{item?.college}
                                                            </div>
                                                        </div>}
                                                    </div>

                                                </div>
                                            </div>
                                        </>)}
                                    </div>}
                                    {(technicalSkill?.length > 0) && <div className="section skills">
                                        <h2 id="editable-techskill-title" placeHolder="SKILLS">{technicalSkillTitle}</h2>
                                        <ul>
                                            {technicalSkill?.map((item, ei) => <>
                                                <li key={ei}>
                                                    <div id={`popover-${ei}-techskill`} className='cursor-pointer'>
                                                        <div id={`editable-techskill-${ei}`} placeHolder="Skill">{item}
                                                        </div>
                                                    </div>
                                                </li>
                                            </>)}
                                        </ul>
                                    </div>}
                                    {(softSkills?.length > 0 && softSkillTitle) && <div className="section skills">
                                        <h2 id="editable-softskill-title" placeHolder="SOFT SKILLS" >{softSkillTitle}</h2>
                                        <ul>
                                            {softSkills?.map((item, ei) => <>
                                                <li key={ei}>
                                                    <div id={`popover-${ei}-softskills`} className='cursor-pointer'>
                                                        <div id={`editable-softskill-${ei}`} placeHolder="Skill">{item}
                                                        </div>
                                                    </div>
                                                </li>
                                            </>)}
                                        </ul>
                                    </div>}
                                    {(awards?.length > 0 && awardTitle) && <div className="section">
                                        <h2 id="editable-award-title" placeHolder="ACHIEVEMENTS">{awardTitle}</h2>
                                        <ul>
                                            {awards?.map((item, ei) => <>
                                                <li id={`popover-${ei}-awards`}>
                                                    <div className='cursor-pointer d-flex justify-content-between'>
                                                        {item?.award_name && <div className='d-flex'>
                                                            <div id={`editable-award-name-${ei}`} className="job-title" placeHolder="Award name">{item?.award_name}
                                                            </div>
                                                        </div>}
                                                        {(item?.received_on && item?.award_name) && <div className='d-flex gap-1'>
                                                            <div id={`editable-award-received-${ei}`} className="job-period" placeHolder="Received On">{item?.received_on}
                                                            </div>
                                                        </div>}
                                                    </div>
                                                </li>
                                            </>)}
                                        </ul>
                                    </div>}
                                    {(externalLink?.length > 0 && externalLinkTitle) && <div className="section">
                                        <h2 id="editable-link-title" placeHolder="Links">{externalLinkTitle}</h2>
                                        <ul>
                                            {externalLink?.map((item, ei) => item.link && <>
                                                <li id={`popover-${ei}-links`}>
                                                    <div className='cursor-pointer d-flex justify-content-between'>
                                                        <div className='d-flex'>
                                                            <div id={`editable-link-name-${ei}`} className="job-title" placeHolder="Link">{item?.link}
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
    );
});
