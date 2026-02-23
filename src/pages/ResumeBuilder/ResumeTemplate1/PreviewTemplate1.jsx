import * as React from "react";
import { RESUME_CALENDER, RESUME_DIAMOND, RESUME_EMAIL, RESUME_MAP_BLUE, RESUME_MAP_GREY, RESUME_MINUS, RESUME_PHONE, RESUME_PLUS } from '../../../assets';


export const PreviewTemplate1 = React.forwardRef((props, ref) => {

    const {
        profile, summaryTitle,
        experienceTitle, experienceDetails,
        technicalSkillTitle, technicalSkill, softSkillTitle, softSkills,
        educationTitle, educationDetails, awardTitle, awards, externalLinkTitle, externalLink
    } = props.props


    return (

        <div className="resume-editor-content-box center-block" ref={ref}>
            <div className="resume-template1">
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
                                <div className='header-holder'>
                                    <div className="HeaderDouble-module_resumeHeader__BDI54 editable" style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                        <div className='HeaderDouble-module_resumeHeaderColLeft__FplZi'>
                                            {profile.name && <div className='editable-field-wrapper relative'>
                                                <div id="editable-name" className="editable-field-highlights text-field editable-field main-name" placeHolder="Your Name">{profile.name}
                                                </div>
                                            </div>}
                                            {profile.designation && <div className="">
                                                <div className="editable-field-wrapper relative">
                                                    <div id="editable-designation" className="designation editable-field-highlights text-field input full-width-field editable-field mb-1" placeHolder="The role you are applying for?" >{profile.designation}
                                                    </div>
                                                </div>
                                            </div>}
                                            <div className="d-flex">
                                                {profile.phone && <div className="d-flex gap-1 justify-content-center align-items-center flex-nowrap" style={{ paddingBottom: "2px" }}>
                                                    <img src={RESUME_PHONE} height={12} />
                                                    <div className="editable-field-wrapper editable-field-wrapper-inline relative ">
                                                        <div id="editable-phone" className="email-phone editable-field-highlights text-field editable-field HeaderDouble-module_contactInfoClass__gXcua" placeHolder="Phone" >{profile.phone}
                                                        </div>
                                                    </div>
                                                </div>}
                                                {profile.email && <div className="d-flex gap-1 justify-content-center align-items-center flex-nowrap" style={{ paddingBottom: "2px" }}>
                                                    <img src={RESUME_EMAIL} height={12} />
                                                    <div className="editable-field-wrapper editable-field-wrapper-inline relative">
                                                        <div id="editable-email" className="email-phone editable-field-highlights text-field editable-field HeaderDouble-module_contactInfoClass__gXcua" placeHolder="Email">{profile.email}
                                                        </div>
                                                    </div>
                                                </div>}
                                                {profile.location && <div className="d-flex gap-1 justify-content-center align-items-center flex-nowrap" style={{ paddingBottom: "2px" }}>
                                                    <img src={RESUME_MAP_BLUE} height={12} />
                                                    <div className='d-flex'>
                                                        <div className="editable-field-wrapper editable-field-wrapper-inline relative">
                                                            <div id="editable-location" className="email-phone editable-field-highlights text-field editable-field HeaderDouble-module_contactInfoClass__gXcua" placeHolder="Location" >{profile.location}
                                                            </div>
                                                        </div>

                                                    </div>
                                                </div>}
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                {(profile.summary && summaryTitle) && <div className='other-resume-part mt-2'>
                                    <div className='summary' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                        <div className='editable-field-wrapper relative'>
                                            <div id="editable-summary-title" className="editable-field-highlights text-field editable-field main-title" placeHolder="SUMMARY">{summaryTitle}
                                            </div>
                                        </div>
                                        <div className="editable-field-wrapper  relative">
                                            <div id='editable-professional-summary' spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting." style={{ textAlign: "left", fontSize: "13px", lineHeight: "16px", marginTop: "4px" }} >
                                                {profile.summary}
                                            </div>
                                        </div>


                                    </div>
                                </div>}
                                {(experienceDetails?.length > 0 && experienceTitle) && <div className='other-resume-part mt-2'>
                                    <div className='experience' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                        <div className='editable-field-wrapper relative mb-1'>
                                            <div id="editable-experience-title" className="editable-field-highlights text-field editable-field main-title" placeHolder="EXPERIENCE" >{experienceTitle}
                                            </div>
                                        </div>
                                        {experienceDetails?.map((item, ei) => <>
                                            {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}

                                            <div id={`popover-${ei}-exp`}>
                                                <div className=''>
                                                    {item?.designation && <div className="editable-field-wrapper relative">
                                                        <div id={`editable-experience-designation-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Title" style={{ fontSize: "18px", lineHeight: "21px", color: "#192745" }} >{item?.designation}
                                                        </div>
                                                    </div>}
                                                    {item?.company_name && <div className="editable-field-wrapper relative">
                                                        <div id={`editable-experience-company-name-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Company Name" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }} >{item?.company_name}
                                                        </div>
                                                    </div>}

                                                    <div className='d-flex gap-2'>
                                                        {item?.period && <div className='d-flex gap-1'>
                                                            <img src={RESUME_CALENDER} height={12} className='my-auto' />
                                                            <div className="editable-field-wrapper relative">
                                                                <div id={`editable-experience-period-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Date period" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} >{item?.period}
                                                                </div>
                                                            </div>
                                                        </div>}
                                                        {item?.location && <div className='d-flex gap-1'>
                                                            <img src={RESUME_MAP_GREY} height={12} className='my-auto' />
                                                            <div className="editable-field-wrapper relative">
                                                                <div id={`editable-experience-location-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Location" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} >{item?.location}
                                                                </div>
                                                            </div>
                                                        </div>}
                                                    </div>

                                                    {item?.projects?.map((pro, pi) => <>
                                                        <div className='mt-1'>

                                                            {pro?.summary && <div className="editable-field-wrapper relative">
                                                                <div id={`editable-experience-project-summary-${ei}-${pi}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Project Summary" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} >{pro?.summary}
                                                                </div>
                                                            </div>}
                                                            <ul>
                                                                {pro?.skills?.map((skill, index) => skill && <>
                                                                    <li>
                                                                        <div className="editable-field-wrapper relative">
                                                                            <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Project Skill" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }}>{skill}
                                                                            </div>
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
                                </div>}
                                {(educationDetails?.length > 0 && educationTitle) && <div className='other-resume-part mt-2'>
                                    <div className='education' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                        <div className='editable-field-wrapper relative mb-1'>
                                            <div id="editable-education-title" className="editable-field-highlights text-field editable-field main-title" placeHolder="EDUCATION">{educationTitle}
                                            </div>
                                        </div>
                                        {educationDetails?.map((item, ei) => <>
                                            {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}

                                            <div id={`popover-${ei}-edu`}>
                                                <div className=''>
                                                    <div className='d-flex gap-1'>
                                                        {item?.degree && <div className='d-flex gap-1'>
                                                            <div id={`editable-education-degree-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Degree" style={{ fontSize: "18px", lineHeight: "21px", color: "#192745" }}>{item?.degree}
                                                            </div>

                                                        </div>}
                                                        {item?.course && <><div>-</div>
                                                            <div className='d-flex gap-1'>
                                                                <div id={`editable-education-course-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Field of Study" style={{ fontSize: "18px", lineHeight: "21px", color: "#192745" }}>{item?.course}
                                                                </div>
                                                            </div></>}
                                                    </div>
                                                    <div className='d-flex gap-1'>
                                                        {item?.university && <div className="d-flex gap-1">
                                                            <div id={`editable-education-university-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="University" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }} >{item?.university}
                                                            </div>
                                                        </div>}
                                                        {item?.college && <>
                                                            <div>-</div>
                                                            <div className="d-flex gap-1">
                                                                <div id={`editable-education-college-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="College" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }} >{item?.college}
                                                                </div>
                                                            </div>
                                                        </>}
                                                    </div>
                                                    <div className='d-flex gap-1'>
                                                        {item?.completion_year && <div className='d-flex'>
                                                            <div className="d-flex">
                                                                <div id={`editable-education-year-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Complation year" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }}>{item?.completion_year}
                                                                </div>
                                                                {item?.country && <div>,</div>}
                                                            </div>
                                                        </div>}
                                                        {item?.country && <div className="d-flex gap-1">
                                                            <div id={`editable-education-country-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Country" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} >{item?.country}
                                                            </div>
                                                        </div>}
                                                    </div>

                                                </div>
                                            </div>
                                        </>)}


                                    </div>
                                </div>}
                                {(technicalSkill?.length > 0 && technicalSkillTitle) && <div className='other-resume-part mt-3'>
                                    <div className='TECHNICAL SKILLS' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                        <div className='editable-field-wrapper relative mb-1'>
                                            <div id="editable-techskill-title" className="editable-field-highlights text-field editable-field main-title" placeHolder="TECHNICAL SKILLS" >{technicalSkillTitle}
                                            </div>
                                        </div>
                                        <ul className="grid-container">
                                            {technicalSkill?.map((item, ei) => <>
                                                <li key={ei} className="">
                                                    <div id={`popover-${ei}-techskill`}>
                                                        <div className=''>
                                                            <div className="editable-field-wrapper relative">
                                                                <div id={`editable-techskill-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Technical Skill" style={{ fontSize: "14px", lineHeight: "17px", color: "#192745", marginTop: "4px", fontWeight: "600" }}>{item}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </li>
                                            </>)}
                                        </ul>

                                    </div>
                                </div>}
                                {(softSkills?.length > 0 && softSkillTitle) && <div className='other-resume-part mt-3'>
                                    <div className='SOFT SKILLS' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                        <div className='editable-field-wrapper relative mb-1'>
                                            <div id="editable-softskill-title" className="editable-field-highlights text-field editable-field main-title" placeHolder="SOFT SKILLS">{softSkillTitle}
                                            </div>
                                        </div>
                                        <ul className="grid-container">
                                            {softSkills?.map((item, ei) => <>
                                                <li key={ei} className="">
                                                    <div id={`popover-${ei}-softskill`} >
                                                        <div className=''>
                                                            <div className="editable-field-wrapper relative">
                                                                <div id={`editable-softskill-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Soft Skill" style={{ fontSize: "14px", lineHeight: "17px", color: "#192745", marginTop: "4px", fontWeight: "600" }}>{item}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                </li>
                                            </>)}
                                        </ul>
                                    </div>
                                </div>}
                                {(awards?.length > 0 && awardTitle) && <div className='other-resume-part mt-3'>
                                    <div className='ACHIEVENTS' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                        <div className='editable-field-wrapper relative mb-1'>
                                            <div id="editable-award-title" className="editable-field-highlights text-field editable-field main-title" placeHolder="ACHIEVENTS" >{awardTitle}
                                            </div>
                                        </div>
                                        {awards?.map((item, ei) => <>
                                            {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}
                                            <div id={`popover-${ei}-awards`} >
                                                <div className=''>
                                                    <div className='d-flex gap-1'>
                                                        {item?.award_name && <div className="d-flex">
                                                            <div className='d-flex gap-1'>
                                                                <img src={RESUME_DIAMOND} height={16} className=' my-auto' />
                                                                <div id={`editable-award-name-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Award name" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }} >{item?.award_name}
                                                                </div>

                                                            </div>
                                                            {item?.received_on && <div style={{ marginTop: "2px" }}>,</div>}
                                                        </div>}

                                                        {(item?.received_on && item?.award_name) && <div className="d-flex gap-1">
                                                            <div id={`editable-award-received-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Received On" style={{ marginTop: "2px", fontSize: "15px", lineHeight: "21px", color: "#192745" }}>{item?.received_on}
                                                            </div>
                                                        </div>}
                                                    </div>
                                                </div>
                                            </div>
                                        </>)}


                                    </div>
                                </div>}
                                {(externalLink?.length > 0 && externalLinkTitle) && <div className='other-resume-part mt-3'>
                                    <div className='LINKS' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                        <div className='editable-field-wrapper relative mb-1'>
                                            <div id="editable-link-title" className="editable-field-highlights text-field editable-field main-title" placeHolder="LINKS" >{externalLinkTitle}
                                            </div>
                                        </div>
                                        {externalLink?.map((item, ei) => <>
                                            {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}
                                            <div id={`popover-${ei}-link`} >
                                                <div className=''>
                                                    <div className='d-flex gap-1'>
                                                        {item?.link && <div className="d-flex">
                                                            <div id={`editable-link-name-${ei}`} spellcheck="false" className="editable-field-highlights text-field editable-field" placeHolder="Link Type" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }}>{item?.link}
                                                            </div>
                                                        </div>}
                                                    </div>
                                                </div>
                                            </div>
                                        </>)}


                                    </div>
                                </div>}

                            </div>

                        </div>
                    </div>
                </div>



            </div>

        </div>

    )
});