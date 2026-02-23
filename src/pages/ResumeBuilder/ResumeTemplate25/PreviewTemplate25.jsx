import * as React from "react";
import { useSelector } from "react-redux";


export const PreviewTemplate25 = React.forwardRef((props, ref) => {
    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props

    const { candidateProfileData } = useSelector((state) => state.auth);

    return (
        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className='resume-template25'>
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
                                <div className="container-resume-25">
                                    <div className="header">
                                        {candidateProfileData?.profile_photo && <img className="profile-circle" src={candidateProfileData?.profile_photo} />}
                                        <div className="contact-info">
                                            {profile?.name && <h1 className="name" id="editable-name">{profile?.name}</h1>}
                                            {profile?.designation && <div className="contact-item">
                                                <div className="contact-icon">👨‍💻</div>
                                                <span id="editable-designation" placeHolder="The role you are applying for?">{profile?.designation}</span>
                                            </div>}
                                            {profile?.phone && <div className="contact-item">
                                                <div className="contact-icon">📱</div>
                                                <span id="editable-phone" placeHolder="Mobile">{profile?.phone}</span>
                                            </div>}
                                            {profile?.email && <div className="contact-item">
                                                <div className="contact-icon">✉️</div>
                                                <span id="editable-email" placeHolder="Email">{profile?.email}</span>
                                            </div>}
                                            {profile?.location && <div className="contact-item">
                                                <div className="contact-icon">🏠</div>
                                                <span id="editable-location" placeHolder="Location" >{profile?.location}</span>
                                            </div>}

                                        </div>
                                    </div>

                                    {(summaryTitle && profile?.summary) && <>
                                        <div className="section-divider"></div>

                                        <div className="section">
                                            <h2 className="section-title" id="editable-summary-title">{summaryTitle}</h2>
                                            <p className="about-text" id='editable-professional-summary' >{profile?.summary}</p>
                                        </div>
                                    </>}


                                    {(experienceDetails?.length > 0 && experienceTitle) && <div className="section">
                                        <h2 className="section-title" id="editable-experience-title" >{experienceTitle}</h2>

                                        {experienceDetails?.map((item, ei) => <>

                                            <div className="experience-item cursor-pointer" id={`popover-${ei}-exp`}>

                                                <div className="date-location">
                                                    {item?.period && <div id={`editable-experience-period-${ei}`} >{item?.period}</div>}
                                                    {item?.location && <div id={`editable-experience-location-${ei}`} >{item?.location}</div>}
                                                </div>
                                                <div className="content">
                                                    <div className='d-flex gap-1'>
                                                        {item?.designation && <>
                                                            <h3 className="job-title" id={`editable-experience-designation-${ei}`}>{item?.designation}</h3>
                                                            <h3 className="job-title">|</h3>
                                                        </>}
                                                        {item?.company_name && <h3 className="job-title" id={`editable-experience-company-name-${ei}`} >{item?.company_name}</h3>}
                                                    </div>
                                                    {item?.projects?.map((pro, pi) => <>
                                                        <div className="ms-2">
                                                            {pro?.summary && <p className='job-description' style={{ color: "#666666" }} >{pro?.summary}</p>}
                                                            {pro?.skills?.length > 0 && <p className='d-flex'>
                                                                <span className="bolded">Skills: </span>
                                                                <div className='d-flex flex-nowrap ms-1'>
                                                                    {pro?.skills?.map((item, index) => <>
                                                                        <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`}> {item}</div>
                                                                        {index !== (pro?.skills?.length - 1) && <div className='me-1'>,</div>}
                                                                    </>)}
                                                                </div>
                                                            </p>}
                                                        </div>
                                                    </>)}

                                                </div>
                                            </div>

                                        </>)}
                                    </div>}


                                    {(educationDetails?.length > 0 && educationTitle) && <>
                                        <div className="section-divider"></div>
                                        <div className="section">
                                            <h2 className="section-title" id="editable-education-title" >{educationTitle}</h2>

                                            {educationDetails?.map((item, ei) => <>
                                                <div className="education-item cursor-pointer" id={`popover-${ei}-edu`}>
                                                    <div className="date-location">
                                                        {item?.completion_year && <div id={`editable-education-year-${ei}`} >{item?.completion_year}</div>}
                                                        {item?.country && <div id={`editable-education-country-${ei}`} >{item?.country}</div>}
                                                    </div>
                                                    <div className="content">
                                                        <div className='d-flex gap-2'>
                                                            {item?.degree && <>
                                                                <h3 className="degree-title" id={`editable-education-degree-${ei}`} >{item?.degree}</h3>
                                                                <h3 className="degree-title">|</h3>
                                                            </>}
                                                            {item?.course && <h3 className="degree-title" id={`editable-education-course-${ei}`} >{item?.course}</h3>}
                                                        </div>
                                                        <div className='d-flex gap-2'>
                                                            {item?.university && <>
                                                                <p className="job-description" id={`editable-education-university-${ei}`} >{item?.university}</p>
                                                                <p className="job-description">|</p>
                                                            </>}
                                                            {item?.college && <p className="job-description" id={`editable-education-college-${ei}`} >{item?.college}</p>}

                                                        </div>
                                                    </div>
                                                </div>
                                            </>)}


                                        </div>
                                    </>}

                                    {(technicalSkill?.length > 0 && technicalSkillTitle) && <>
                                        <div className="section-divider"></div>

                                        <div className="section">
                                            <h2 className="section-title" id="editable-techskill-title" >{technicalSkillTitle}</h2>
                                            <ul className="expertise-list">
                                                {technicalSkill?.map((item, ei) => <>
                                                    <li key={ei} className="skill-category">
                                                        <span className='cursor-pointer' id={`popover-${ei}-techskill`} >
                                                            <span id={`editable-techskill-${ei}`}>{item}</span>
                                                        </span>
                                                    </li>
                                                </>)}
                                            </ul>
                                        </div>

                                    </>}

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
});
