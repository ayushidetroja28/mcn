import * as React from "react";


export const PreviewTemplate2 = React.forwardRef((props, ref) => {
    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props

    return (
        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className='resume-template2'>
                <link
                    disabled
                    rel="stylesheet"
                    href="../index.scss"
                />
                <style type="text/css" media="print">
                    {`@page {
                                            size: A4 portrait;
                                            margin: 2rem 0rem 2rem 0rem !important;
                                        }
                                        ::-webkit-scrollbar {
                                            height: 0px;
                                            width: 0px;
                                        }`}
                </style>
                <link href="./index.scss" rel="stylesheet" />
                <div style={{ position: "relative" }}>
                    <div id="main-resume-data" className="resume-renderer-page browser-resume-page browserResumePage " style={{ padding: "10px 50px 20px" }}>
                        <div className='resume-page-wrapper'>
                            <div style={{ position: "relative", zIndex: "2" }}>
                                <div className="sheet">
                                    <div className="two-column resume">
                                        <section className="resume__section resume__header">
                                            <div className="resume__content">
                                                <div id="editable-name" className='h1 editable-field' placeHolder="Full Name" >{profile?.name}</div>
                                                <div className="info-item">
                                                    <div id="editable-location" className="info-text" placeHolder="Location">{profile?.location}</div>
                                                </div>
                                                <div className="info-item">
                                                    <div id="editable-designation" className="info-text" placeHolder="The role you are applying for?">{profile?.designation}</div>
                                                </div>
                                                <div className="info-item">
                                                    <div id="editable-email" className="info-text" placeHolder="Email">{profile?.email}</div>
                                                </div>
                                                <div className="info-item" >
                                                    <div id="editable-phone" className="info-text editable-field" placeHolder="Mobile">{profile.phone}</div>
                                                </div>
                                            </div>
                                        </section>

                                        <div className="resume__columns">
                                            <div className="resume__main">
                                                <section className="resume__section resume__summary">
                                                    <div className="resume__content">
                                                        <div className="resume__section-title">
                                                            <i className="fa fa-pencil-square-o"></i>
                                                            <h2 id="editable-summary-title" className="editable-field" placeHolder="Professional Summary">{summaryTitle}</h2>
                                                        </div>
                                                        <p id='editable-professional-summary' className="editable-field" placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting." style={{ textAlign: "left", fontSize: "13px", lineHeight: "16px", marginTop: "4px" }}>{profile.summary}</p>
                                                    </div>
                                                </section>

                                                {(experienceDetails?.length > 0) && <section className="resume__section resume__experience">
                                                    <div className="resume__content">
                                                        <div className="resume__section-title">
                                                            <i className="fa fa-briefcase"></i>
                                                            <h2 id="editable-experience-title" placeHolder="Employment History" className="editable-field">{experienceTitle}</h2>
                                                        </div>
                                                        {experienceDetails?.map((item, ei) => <>
                                                            {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}

                                                            <div id={`popover-${ei}-exp`} className={`xp-item`}>
                                                                <div className='cursor-pointer'>
                                                                    <div className="d-flex gap-2">
                                                                        {item?.designation && <div id={`editable-experience-designation-${ei}`} className="xp-job editable-field" placeHolder="Title" >{item?.designation}
                                                                        </div>}
                                                                        {item?.company_name && <div className="d-flex gap-1">
                                                                            @
                                                                            <div id={`editable-experience-company-name-${ei}`} className="xp-job editable-field" placeHolder="Company Name">{item?.company_name}
                                                                            </div>
                                                                        </div>}
                                                                    </div>

                                                                    <div className='d-flex gap-2'>

                                                                        {item?.period && <div id={`editable-experience-period-${ei}`} className="xp-date editable-field" placeHolder="Date period">{item?.period}
                                                                        </div>}

                                                                        {item?.location && <div id={`editable-experience-location-${ei}`} className="xp-date editable-field" placeHolder="Location">{item?.location}
                                                                        </div>}

                                                                    </div>

                                                                    {item?.projects?.map((pro, pi) => <>
                                                                        <div className='mt-1'>

                                                                            {pro?.summary && <div className="editable-field-wrapper relative">
                                                                                <div id={`editable-experience-project-summary-${ei}-${pi}`} className="editable-field-highlights text-field editable-field" placeHolder="Project Summary" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }}>{pro?.summary}
                                                                                </div>
                                                                            </div>}
                                                                            <ul>
                                                                                {pro?.skills?.map((skill, index) => skill && <>
                                                                                    <li>
                                                                                        <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`} className="editable-field-highlights text-field editable-field" placeHolder="Project Skill" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} >{skill}
                                                                                        </div>
                                                                                    </li>
                                                                                </>)}
                                                                            </ul>
                                                                        </div>
                                                                    </>)}
                                                                </div>
                                                            </div>
                                                        </>)}
                                                    </div>
                                                </section>}

                                                {(educationDetails?.length > 0 && educationTitle) && <section className="resume__section resume__experience">
                                                    <div className="resume__content">
                                                        <div className="resume__section-title">
                                                            <i className="fa fa-briefcase"></i>
                                                            <h2 id="editable-education-title" placeHolder="Education History" >{educationTitle}</h2>
                                                        </div>
                                                        {educationDetails?.map((item, ei) => <>
                                                            {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}
                                                            <div id={`popover-${ei}-edu`}>
                                                                <div className='cursor-pointer xp-item'>
                                                                    <div className='d-flex gap-1'>
                                                                        {item?.degree && <div className='d-flex gap-1'>
                                                                            <div id={`editable-education-degree-${ei}`} className="xp-job" placeHolder="Degree">{item?.degree}
                                                                            </div>
                                                                        </div>}
                                                                        {item?.course && <>
                                                                            <div>-</div>
                                                                            <div className='d-flex gap-1'>
                                                                                <div id={`editable-education-course-${ei}`} className="xp-job editable-field" placeHolder="Field of Study">{item?.course}
                                                                                </div>
                                                                            </div>
                                                                        </>}
                                                                    </div>
                                                                    <div className='d-flex gap-1'>
                                                                        {item?.university && <div className="d-flex gap-1">
                                                                            <div id={`editable-education-university-${ei}`} className="xp-job editable-field" placeHolder="University" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "500" }}>{item?.university}
                                                                            </div>
                                                                        </div>}
                                                                        {item?.college && <>
                                                                            <div className="my-auto">-</div>
                                                                            <div className="d-flex gap-1">
                                                                                <div id={`editable-education-college-${ei}`} className="xp-job editable-field" placeHolder="College" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "500" }}>{item?.college}
                                                                                </div>
                                                                            </div>
                                                                        </>}
                                                                    </div>
                                                                    <div className='d-flex gap-1'>
                                                                        {item?.year && <div className='d-flex'>
                                                                            <div className="d-flex">
                                                                                <div id={`editable-education-year-${ei}`} className="xp-date editable-field" placeHolder="Complation year" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }}>{item?.year}
                                                                                </div>
                                                                                {item?.country && <div>,</div>}
                                                                            </div>
                                                                        </div>}
                                                                        {item?.country && <div className="d-flex gap-1">
                                                                            <div id={`editable-education-country-${ei}`} className="xp-date editable-field" placeHolder="Country" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }}>{item?.country}
                                                                            </div>
                                                                        </div>}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </>)}



                                                    </div>
                                                </section>}

                                                {(awards?.length > 0 && awardTitle) && <section className="resume__section resume__experience">
                                                    <div className="resume__content">
                                                        <div className="resume__section-title">
                                                            <i className="fa fa-briefcase"></i>
                                                            <h2 id="editable-award-title" placeHolder="ACHIEVEMENTS">{awardTitle}</h2>
                                                        </div>
                                                        {awards?.map((item, ei) => <>
                                                            {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}
                                                            <div id={`popover-${ei}-awards`} >
                                                                <div className='cursor-pointer xp-item'>
                                                                    <div className="d-flex gap-1">
                                                                        {item?.award_name && <div className='d-flex'>
                                                                            <div className='d-flex gap-1'>

                                                                                <div id={`editable-award-name-${ei}`} className="xp-job" placeHolder="Award name" >{item?.award_name}
                                                                                </div>
                                                                            </div>
                                                                            {item?.received_on && <div style={{ marginTop: "2px" }}>,</div>}

                                                                        </div>}
                                                                        {(item?.received_on && item?.award_name) && <div className='d-flex gap-1'>
                                                                            <div className="d-flex gap-1">
                                                                                <div id={`editable-award-received-${ei}`} className="xp-job editable-field" placeHolder="Received On">{item?.received_on}
                                                                                </div>
                                                                            </div>
                                                                        </div>}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </>)}
                                                    </div>
                                                </section>}


                                            </div>

                                            <div className="resume__side">
                                                {(technicalSkill?.length > 0 && technicalSkillTitle) && <section className="resume__section resume__skills">
                                                    <div className="resume__content">
                                                        <div className="resume__section-title">
                                                            <i className="fa fa-align-center"></i>
                                                            <h2 id="editable-techskill-title" placeHolder="TECHNICAL SKILLS" >{technicalSkillTitle}</h2>
                                                        </div>
                                                        <ul className="grid-container">
                                                            {technicalSkill?.map((item, ei) => <>
                                                                <li key={ei} className="grid-item">
                                                                    <div id={`popover-${ei}-techskill`}>
                                                                        <div className='cursor-pointer'>
                                                                            <div className="extra">
                                                                                <div id={`editable-techskill-${ei}`} className="editable-field extra-info" placeHolder="Technical Skill" style={{ fontSize: "14px", lineHeight: "17px", color: "#192745", marginTop: "4px", fontWeight: "500" }}>{item}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            </>)}
                                                        </ul>
                                                    </div>
                                                </section>}
                                                {(softSkills?.length > 0 && softSkillTitle) && <section className="resume__section resume__skills">
                                                    <div className="resume__content">
                                                        <div className="resume__section-title">
                                                            <i className="fa fa-align-center"></i>
                                                            <h2 id="editable-softskill-title" placeHolder="SOFT SKILLS" >{softSkillTitle}</h2>
                                                        </div>
                                                        <ul className="grid-container">
                                                            {softSkills?.map((item, ei) => <>
                                                                <li key={ei} className="grid-item">
                                                                    <div id={`popover-${ei}-softskills`} >
                                                                        <div className='cursor-pointer'>
                                                                            <div className="extra">
                                                                                <div id={`editable-softskill-${ei}`} className="editable-field extra-info" placeHolder="Soft Skill" style={{ fontSize: "14px", lineHeight: "17px", color: "#192745", marginTop: "4px", fontWeight: "500" }} >{item}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            </>)}
                                                        </ul>

                                                    </div>
                                                </section>}
                                                {(externalLink?.length > 0 && externalLinkTitle) && <section className="resume__section resume__skills">
                                                    <div className="resume__content">
                                                        <div className="resume__section-title">
                                                            <i className="fa fa-align-center"></i>
                                                            <h2 id="editable-link-title" placeHolder="Links">{externalLinkTitle}</h2>
                                                        </div>
                                                        <ul className="grid-container">
                                                            {externalLink?.map((item, ei) => <>
                                                                <li key={ei} className="grid-item">

                                                                    <div id={`popover-${ei}-link`}>
                                                                        <div className='cursor-pointer'>
                                                                            <div className='d-flex gap-1'>
                                                                                {item.link && <div className="d-flex">
                                                                                    <div id={`editable-link-name-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Link Type" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "500" }}>{item.link}
                                                                                    </div>
                                                                                </div>}
                                                                            </div>



                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            </>)}
                                                        </ul>

                                                    </div>
                                                </section>}


                                            </div>
                                        </div>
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
