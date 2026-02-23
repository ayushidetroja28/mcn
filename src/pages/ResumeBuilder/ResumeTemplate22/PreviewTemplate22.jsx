import * as React from "react";
import { useSelector } from "react-redux";


export const PreviewTemplate22 = React.forwardRef((props, ref) => {
    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props

    const { candidateProfileData } = useSelector((state) => state.auth);

    return (
        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className='resume-template22'>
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
                                <div className="container-resume-22">
                                    <header className="header">
                                        <div className="header-content d-flex justify-content-between">
                                            <div className="contact-info">
                                                {profile?.location && <p className='text-white'>{profile?.location}</p>}
                                                {profile?.phone && <p className='text-white'>{profile?.phone}</p>}
                                                {profile?.email && <p className='text-white' >{profile?.email}</p>}
                                            </div>
                                            <div className="name-section">
                                                {profile?.name && <h2 className="name" id="editable-name" placeHolder="Full Name" >{profile?.name}</h2>}
                                                {profile?.designation && <p className='text-white' id="editable-designation" placeHolder="The role you are applying for?" >{profile?.designation}</p>}
                                            </div>
                                        </div>
                                    </header>

                                    <main className="main-content">
                                        {(summaryTitle && profile?.summary) && <section className="section">
                                            <h2 className="section-title" id="editable-summary-title" placeHolder="Professional Summary" >{summaryTitle}</h2>
                                            <div className="summary" id='editable-professional-summary' placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting.">
                                                {profile.summary}
                                            </div>
                                        </section>}

                                        {(experienceDetails?.length > 0 && experienceTitle) && <section className="section">
                                            <h2 className="section-title" id="editable-experience-title" placeHolder="Work Experience" >{experienceTitle}</h2>

                                            {experienceDetails?.map((item, ei) => <>
                                                <div className="job cursor-pointer" id={`popover-${ei}-exp`}>
                                                    <div className="job-header">
                                                        <div className='d-flex gap-2'>
                                                            {item?.designation && <>
                                                                <div className="job-title" id={`editable-experience-designation-${ei}`} >{item?.designation}</div>
                                                                <div className="job-title">|</div>
                                                            </>}
                                                            {item?.company_name && <div className="job-title" id={`editable-experience-company-name-${ei}`} >{item?.company_name}</div>}
                                                        </div>
                                                        <div className='d-flex justify-content-between gap-2'>
                                                            {item?.period && <>
                                                                <div className="job-date" id={`editable-experience-period-${ei}`}>{item?.period}</div>
                                                                <div className="job-date">|</div>
                                                            </>}
                                                            {item?.location && <div className="job-date" id={`editable-experience-location-${ei}`} >{item?.location}</div>}
                                                        </div>
                                                    </div>
                                                    {item?.projects?.map((pro, pi) => <>
                                                        <div className="smallText ms-2">

                                                            {pro?.summary && <ul className="job-duties">
                                                                <li style={{ color: "#666666" }} id={`editable-experience-project-summary-${ei}-${pi}`}>{pro?.summary}</li>
                                                            </ul>}
                                                            {pro?.skills?.length > 0 && <p className='d-flex'>
                                                                <span className="bolded">Skills: </span>
                                                                <div className='d-flex flex-nowrap ms-1'>
                                                                    {pro?.skills?.map((item, index) => <>
                                                                        <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`} contentEditable="true">{item}</div>
                                                                        {index !== (pro?.skills?.length - 1) && <div className='me-1'>,</div>}
                                                                    </>)}
                                                                </div>
                                                            </p>}
                                                        </div>
                                                    </>)}
                                                </div>
                                            </>)}


                                        </section>}
                                        {(educationDetails?.length > 0 && educationTitle) && <section className="section">
                                            <h2 className="section-title" id="editable-education-title">{educationTitle}</h2>

                                            {educationDetails?.map((item, ei) => <>
                                                <div className="education-item cursor-pointer" id={`popover-${ei}-edu`} >
                                                    <div className="education-header">
                                                        <div className='d-flex gap-2'>
                                                            {item?.degree && <>
                                                                <div className="degree" id={`editable-education-degree-${ei}`}>{item?.degree}</div>
                                                                <div className="degree">|</div>
                                                            </>}
                                                            {item?.course && <div className="degree" id={`editable-education-course-${ei}`}>{item?.course}</div>}

                                                        </div>
                                                        {item?.completion_year && <div className="job-date" id={`editable-education-year-${ei}`}>{item?.completion_year}</div>}
                                                    </div>
                                                    <div className='d-flex gap-2'>
                                                        {item?.university && <>
                                                            <div className="school" id={`editable-education-university-${ei}`} >{item?.university}</div>
                                                            <div className="school">|</div>
                                                        </>}
                                                        {item?.college && <div className="school" id={`editable-education-college-${ei}`} >{item?.college}</div>}
                                                    </div>
                                                    {item?.country && <div className="education-description" id={`editable-education-country-${ei}`}>{item?.country}
                                                    </div>}
                                                </div>
                                            </>)}
                                        </section>}


                                        {(technicalSkill?.length > 0 && technicalSkillTitle) && <section className="section">
                                            <h2 className="section-title" id="editable-techskill-title" placeHolder="SKILLS" >{technicalSkillTitle}</h2>
                                            <div className="skills-grid">
                                                {technicalSkill?.map((item, ei) => <>
                                                    <span key={ei} className="skill-category">
                                                        <span id={`popover-${ei}-techskill`} className='cursor-pointer skill'>
                                                            <span className="skill-name-resume" id={`editable-techskill-${ei}`} >{item}</span>
                                                        </span>
                                                    </span>
                                                </>)}
                                            </div>

                                        </section>}

                                        {(softSkills?.length > 0 && softSkillTitle) && <section className="section">
                                            <h2 className="section-title" id="editable-softskill-title" placeHolder="SOFT SKILLS" >{softSkillTitle}</h2>

                                            <div className="skills-grid">
                                                {softSkills?.map((item, ei) => <>
                                                    <span key={ei} className="skill-category">
                                                        <span id={`popover-${ei}-softskills`} className='cursor-pointer skill'>
                                                            <span className="skill-name-resume" id={`editable-softskill-${ei}`}>{item}</span>
                                                        </span>
                                                    </span>
                                                </>)}
                                            </div>

                                        </section>}
                                    </main>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
});
