import React, { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Modal, ModalBody, ModalFooter, ModalHeader, PopoverBody, UncontrolledPopover } from "reactstrap";
import { RESUME_CALENDER, RESUME_DIAMOND, RESUME_EMAIL, RESUME_MAP_BLUE, RESUME_MAP_GREY, RESUME_MINUS, RESUME_PHONE, RESUME_PLUS } from '../../../assets';
import { ButtonComponent } from '../../../components';
import './index.scss';
import { PreviewTemplate1 } from "./PreviewTemplate1";

const ResumeTemplate1 = (props) => {
    const {
        profile, setSummaryTitle, setProfile, summaryTitle,
        experienceTitle, experienceDetails, setEditableExperience, setEditableExperienceProject, setEditableExperienceProjectSkills, deleteExp, addExp, setExperienceTitle,
        technicalSkillTitle, setTechnicalSkillTitle, technicalSkill, setEditableTechSkill, deleteTechSkill, addTechSkill, softSkillTitle, setSoftSkillTitle, softSkills, setEditableSoftSkill, deleteSoftSkill, addSoftSkill,
        educationTitle, setEducationTitle, educationDetails, setEditableEducation, deleteEducation, addEducation,
        awardTitle, setAwardTitle, awards, setEditableAward, deleteAward, addAward,
        externalLinkTitle, setExternalLinkTitle, externalLink, setEditableLink, deleteLink, addLink
    } = props
    const canvasRef = useRef(null);

    const [openPopover, setOpenPopover] = useState(null);
    const [modal, setModal] = useState(false);

    const targetRef = useRef();


    const onKeyDown = (e) => {
        if (e.key === 'Enter') {
            document.execCommand('insertLineBreak');
            e.preventDefault();
        }
    }

    const componentRef = useRef(null);

    const handleAfterPrint = React.useCallback(() => {
        console.log("`onAfterPrint` called");
    }, []);

    const handleBeforePrint = React.useCallback(() => {
        console.log("`onBeforePrint` called");
        return Promise.resolve();
    }, []);

    const resumeName = () => {
        if (profile?.name) {
            let name = profile?.name;
            return name?.includes(" ") ? (name.split(" ")?.[0] + "_" + name.split(" ")?.[1] + "_resume") : (name + "_resume")
        } else {
            return "Resume"
        }
    }

    const printFn = useReactToPrint({
        contentRef: componentRef,
        documentTitle: resumeName(),
        onAfterPrint: handleAfterPrint,
        onBeforePrint: handleBeforePrint,
    });
    const MainModal = () => (
        <>
            <Modal isOpen={modal}
                fullscreen={true}
                toggle={() => setModal(!modal)}
                className="">
                <ModalHeader id="crop_image_header" toggle={() => setModal(!modal)}>Preview </ModalHeader>
                <ModalBody>
                    <PreviewTemplate1 ref={componentRef} props={props} />
                </ModalBody>
                <ModalFooter>
                    <ButtonComponent name="DOWNLOAD" color="primary" id="crop_image_submit" onClick={printFn} />
                </ModalFooter>

            </Modal>
        </>
    )


    return (
        <div>
            <div className='pb-2 d-flex justify-content-end align-items-end'>
                <ButtonComponent name="PREVIEW" onClick={() => setModal(true)} />
            </div>
            {modal && <MainModal />}
            <div className="resume-editor-content-box center-block" ref={targetRef}>
                <div className='resume-template1'>
                    <div style={{ position: "relative" }}>
                        <div id="main-resume-data" className="resume-renderer-page browser-resume-page browserResumePage " style={{ padding: "10px 50px 20px" }}>
                            <div className='resume-page-wrapper'>
                                <div style={{ position: "relative", zIndex: "2" }}>
                                    <div className='header-holder'>
                                        <div className="HeaderDouble-module_resumeHeader__BDI54 editable" style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                            <div className='HeaderDouble-module_resumeHeaderColLeft__FplZi'>
                                                <div className='editable-field-wrapper relative'>
                                                    <div id="editable-name" contentEditable="true" className="editable-field-highlights text-field editable-field main-name" placeHolder="Your Name" onInput={(e) => {
                                                        const text = e.currentTarget.textContent.trim();
                                                        if (text === "") {
                                                            e.currentTarget.innerHTML = "";
                                                        }
                                                        let p = { ...profile }
                                                        p.name = text
                                                        setProfile(p);
                                                    }}>
                                                    </div>
                                                </div>
                                                <div className="">
                                                    <div className="editable-field-wrapper relative">
                                                        <div contentEditable="true" id="editable-designation" className="designation editable-field-highlights text-field input full-width-field editable-field mb-1" placeHolder="The role you are applying for?" onInput={(e) => {
                                                            const text = e.currentTarget.textContent.trim();
                                                            if (text === "") {
                                                                e.currentTarget.innerHTML = "";
                                                            }
                                                            let p = { ...profile }
                                                            p.designation = text
                                                            setProfile(p);
                                                        }}>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-flex">
                                                    <div className="d-flex gap-1 justify-content-center align-items-center flex-nowrap" style={{ paddingBottom: "2px" }}>
                                                        <img src={RESUME_PHONE} height={12} />
                                                        <div className="editable-field-wrapper editable-field-wrapper-inline relative ">
                                                            <div contentEditable="true" id="editable-phone" className="email-phone editable-field-highlights text-field editable-field HeaderDouble-module_contactInfoClass__gXcua" placeHolder="Phone" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                let p = { ...profile }
                                                                p.phone = text
                                                                setProfile(p);
                                                            }}>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex gap-1 justify-content-center align-items-center flex-nowrap" style={{ paddingBottom: "2px" }}>
                                                        <img src={RESUME_EMAIL} height={12} />
                                                        <div className="editable-field-wrapper editable-field-wrapper-inline relative">
                                                            <div contentEditable="true" id="editable-email" className="email-phone editable-field-highlights text-field editable-field HeaderDouble-module_contactInfoClass__gXcua" placeHolder="Email" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                let p = { ...profile }
                                                                p.email = text
                                                                setProfile(p);
                                                            }}>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex gap-1 justify-content-center align-items-center flex-nowrap" style={{ paddingBottom: "2px" }}>
                                                        <img src={RESUME_MAP_BLUE} height={12} />
                                                        <div className='d-flex'>
                                                            <div className="editable-field-wrapper editable-field-wrapper-inline relative">
                                                                <div contentEditable="true" id="editable-location" className="email-phone editable-field-highlights text-field editable-field HeaderDouble-module_contactInfoClass__gXcua" placeHolder="Location" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    let p = { ...profile }
                                                                    p.location = text
                                                                    setProfile(p);
                                                                }}>
                                                                </div>
                                                            </div>

                                                        </div>
                                                    </div></div>
                                            </div>

                                        </div>
                                    </div>

                                    <div className='other-resume-part mt-2'>
                                        <div className='summary' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                            <div className='editable-field-wrapper relative'>
                                                <div id="editable-summary-title" contentEditable="true" className="editable-field-highlights text-field editable-field main-title" onKeyDown={(e) => onKeyDown(e)} placeHolder="SUMMARY" onInput={(e) => {
                                                    setSummaryTitle(e.target.innerHTML);
                                                }}>
                                                </div>
                                            </div>
                                            <div className="editable-field-wrapper  relative">
                                                <div id='editable-professional-summary' spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting." style={{ textAlign: "left", fontSize: "13px", lineHeight: "16px", marginTop: "4px" }} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    let p = { ...profile }
                                                    p.summary = text
                                                    setProfile(p);
                                                }}></div></div>


                                        </div>
                                    </div>
                                    {(experienceDetails?.length > 0) && <div className={`other-resume-part mt-2`}>
                                        <div className='experience' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                            <div className='editable-field-wrapper relative mb-1'>
                                                <div id="editable-experience-title" contentEditable="true" className="editable-field-highlights text-field editable-field main-title" onKeyDown={(e) => onKeyDown(e)} placeHolder="EXPERIENCE" onInput={(e) => {
                                                    setExperienceTitle(e.target.innerHTML);
                                                }}>
                                                </div>
                                            </div>
                                            {experienceDetails?.map((item, ei) => <>
                                                {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}
                                                <UncontrolledPopover
                                                    placement="top"
                                                    isOpen={openPopover === `popover-${ei}-exp`}
                                                    target={`popover-${ei}-exp`}
                                                >
                                                    <PopoverBody>
                                                        <div className='d-flex gap-2 p-1'>
                                                            <img src={RESUME_PLUS} height={16} className='cursor-pointer' onClick={(e) => addExp(ei)
                                                            } />
                                                            <img src={RESUME_MINUS} height={16} className='cursor-pointer' onClick={(e) => deleteExp(ei)
                                                            } />
                                                        </div>
                                                    </PopoverBody>
                                                </UncontrolledPopover>
                                                <div id={`popover-${ei}-exp`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-exp` ? null : `popover-${ei}-exp`)} className={`section`}>
                                                    <div className='cursor-pointer'>

                                                        <div className="editable-field-wrapper relative">
                                                            <div id={`editable-experience-designation-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Title" style={{ fontSize: "18px", lineHeight: "21px", color: "#192745" }} onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableExperience(ei, "designation", text);
                                                            }}>
                                                            </div>
                                                        </div>
                                                        <div className="editable-field-wrapper relative">
                                                            <div id={`editable-experience-company-name-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Company Name" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }} onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableExperience(ei, "company_name", text);
                                                            }}>
                                                            </div>
                                                        </div>

                                                        <div className='d-flex gap-2'>
                                                            <div className='d-flex gap-1'>
                                                                <img src={RESUME_CALENDER} height={12} className='my-auto' />
                                                                <div className="editable-field-wrapper relative">
                                                                    <div id={`editable-experience-period-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Date period" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableExperience(ei, "period", text);
                                                                    }}>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='d-flex gap-1'>
                                                                <img src={RESUME_MAP_GREY} height={12} className='my-auto' />
                                                                <div className="editable-field-wrapper relative">
                                                                    <div id={`editable-experience-location-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Location" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableExperience(ei, "location", text);
                                                                    }}>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {item?.projects?.map((pro, pi) => <>
                                                            <div className='mt-1'>

                                                                <div className="editable-field-wrapper relative">
                                                                    <div id={`editable-experience-project-summary-${ei}-${pi}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Project Summary" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableExperienceProject(ei, "projects", text, pi, "summary");
                                                                    }}>
                                                                    </div>
                                                                </div>
                                                                {/* document.getElementById(`editable-experience-project-skills-${ei}-${pi}-${index}`).innerText = item */}
                                                                <ul>
                                                                    {pro?.skills?.map((item, index) => <>
                                                                        <li>
                                                                            <div className="editable-field-wrapper relative">
                                                                                <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Project Skill" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
                                                                                    const text = e.currentTarget.textContent.trim();
                                                                                    if (text === "") {
                                                                                        e.currentTarget.innerHTML = "";
                                                                                    }
                                                                                    setEditableExperienceProjectSkills(ei, "projects", text, pi, "skills", index);
                                                                                }}>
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
                                    {educationDetails?.length > 0 && <div className={`other-resume-part mt-3 section`}>
                                        <div className='education' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                            <div className='editable-field-wrapper relative mb-1'>
                                                <div id="editable-education-title" contentEditable="true" className="editable-field-highlights text-field editable-field main-title" onKeyDown={(e) => onKeyDown(e)} placeHolder="EDUCATION" onInput={(e) => {
                                                    setEducationTitle(e.target.innerHTML);
                                                }}>
                                                </div>
                                            </div>
                                            {educationDetails?.map((item, ei) => <>
                                                {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}
                                                <UncontrolledPopover
                                                    placement="top"
                                                    isOpen={openPopover === `popover-${ei}-edu`}
                                                    target={`popover-${ei}-edu`}
                                                >
                                                    <PopoverBody>
                                                        <div className='d-flex gap-2 p-1'>
                                                            <img src={RESUME_PLUS} height={16} className='cursor-pointer' onClick={(e) => addEducation(ei)
                                                            } />
                                                            <img src={RESUME_MINUS} height={16} className='cursor-pointer' onClick={(e) => deleteEducation(ei)
                                                            } />
                                                        </div>
                                                    </PopoverBody>
                                                </UncontrolledPopover>
                                                <div id={`popover-${ei}-edu`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-edu` ? null : `popover-${ei}-edu`)} className={`section`} >
                                                    <div className='cursor-pointer'>
                                                        <div className='d-flex gap-1'>
                                                            <div className='d-flex gap-1'>

                                                                <div id={`editable-education-degree-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Degree" style={{ fontSize: "18px", lineHeight: "21px", color: "#192745" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "degree", text);
                                                                }}>
                                                                </div>

                                                            </div>
                                                            <div>-</div>
                                                            <div className='d-flex gap-1'>
                                                                <div id={`editable-education-course-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Field of Study" style={{ fontSize: "18px", lineHeight: "21px", color: "#192745" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "course", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className='d-flex gap-1'>
                                                            <div className="d-flex gap-1">
                                                                <div id={`editable-education-university-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="University" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "university", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                            <div>-</div>
                                                            <div className="d-flex gap-1">
                                                                <div id={`editable-education-college-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="College" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "college", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className='d-flex gap-1'>
                                                            <div className='d-flex'>
                                                                <div className="d-flex">
                                                                    <div id={`editable-education-year-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Complation year" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableEducation(ei, "year", text);
                                                                    }}>
                                                                    </div>
                                                                    <div>,</div>
                                                                </div>
                                                            </div>
                                                            <div className="d-flex gap-1">
                                                                <div id={`editable-education-country-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Country" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "country", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                </div>
                                            </>)}


                                        </div>
                                    </div>}
                                    {technicalSkill?.length > 0 && <div className={`other-resume-part mt-3 section `}>
                                        <div className='print-container' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                            <div className='editable-field-wrapper relative mb-1'>
                                                <div id="editable-techskill-title" contentEditable="true" className="editable-field-highlights text-field editable-field main-title" onKeyDown={(e) => onKeyDown(e)} placeHolder="TECHNICAL SKILLS" onInput={(e) => {
                                                    setTechnicalSkillTitle(e.target.innerHTML);
                                                }}>
                                                </div>
                                            </div>
                                            <ul className="grid-container">
                                                {technicalSkill?.map((item, ei) => <>
                                                    <li key={ei} className="">
                                                        <UncontrolledPopover
                                                            placement="top"
                                                            isOpen={openPopover === `popover-${ei}-techskill`}
                                                            target={`popover-${ei}-techskill`}
                                                        >
                                                            <PopoverBody>
                                                                <div className='d-flex gap-2 p-1'>
                                                                    <img src={RESUME_PLUS} height={16} className='cursor-pointer' onClick={(e) => addTechSkill(ei)
                                                                    } />
                                                                    <img src={RESUME_MINUS} height={16} className='cursor-pointer' onClick={(e) => deleteTechSkill(ei)
                                                                    } />
                                                                </div>
                                                            </PopoverBody>
                                                        </UncontrolledPopover>
                                                        <div id={`popover-${ei}-techskill`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-techskill` ? null : `popover-${ei}-techskill`)} >
                                                            <div className='cursor-pointer'>
                                                                <div className="editable-field-wrapper relative">
                                                                    <div id={`editable-techskill-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Technical Skill" style={{ fontSize: "14px", lineHeight: "17px", color: "#192745", marginTop: "4px", fontWeight: "600" }} onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableTechSkill(ei, text);
                                                                    }}>
                                                                    </div>
                                                                </div>



                                                            </div>
                                                        </div>
                                                    </li>
                                                </>)}
                                            </ul>

                                        </div>
                                    </div>}
                                    {softSkills?.length > 0 && <div className={`other-resume-part mt-3 section `}>
                                        <div className='print-cointer' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                            <div className='editable-field-wrapper relative mb-1'>
                                                <div id="editable-softskill-title" contentEditable="true" className="editable-field-highlights text-field editable-field main-title" placeHolder="SOFT SKILLS" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    setSoftSkillTitle(e.target.innerHTML);
                                                }}>
                                                </div>
                                            </div>
                                            <ul className="grid-container">
                                                {softSkills?.map((item, ei) => <>
                                                    <li key={ei} className="">
                                                        <UncontrolledPopover
                                                            placement="top"
                                                            isOpen={openPopover === `popover-${ei}-softskill`}
                                                            target={`popover-${ei}-softskill`}
                                                        >
                                                            <PopoverBody>
                                                                <div className='d-flex gap-2 p-1'>
                                                                    <img src={RESUME_PLUS} height={16} className='cursor-pointer' onClick={(e) => addSoftSkill(ei)
                                                                    } />
                                                                    <img src={RESUME_MINUS} height={16} className='cursor-pointer' onClick={(e) => deleteSoftSkill(ei)
                                                                    } />
                                                                </div>
                                                            </PopoverBody>
                                                        </UncontrolledPopover>
                                                        <div id={`popover-${ei}-softskill`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-softskill` ? null : `popover-${ei}-softskill`)}>
                                                            <div className='cursor-pointer'>
                                                                <div className="editable-field-wrapper relative">
                                                                    <div id={`editable-softskill-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Soft Skill" style={{ fontSize: "14px", lineHeight: "17px", color: "#192745", marginTop: "4px", fontWeight: "600" }} onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableSoftSkill(ei, text);
                                                                    }}>
                                                                    </div>
                                                                </div>



                                                            </div>
                                                        </div>

                                                    </li>
                                                </>)}
                                            </ul>


                                        </div>
                                    </div>}
                                    {awards?.length > 0 && <div className={`other-resume-part mt-3 section `}>
                                        <div className='ACHIEVENTS' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                            <div className='editable-field-wrapper relative mb-1'>
                                                <div id="editable-award-title" contentEditable="true" className="editable-field-highlights text-field editable-field main-title" onKeyDown={(e) => onKeyDown(e)} placeHolder="ACHIEVEMENTS" onInput={(e) => {
                                                    setAwardTitle(e.target.innerHTML);
                                                }}>
                                                </div>
                                            </div>
                                            {awards?.map((item, ei) => <>
                                                {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}
                                                <UncontrolledPopover
                                                    placement="top"
                                                    isOpen={openPopover === `popover-${ei}-awards`}
                                                    target={`popover-${ei}-awards`}
                                                >
                                                    <PopoverBody>
                                                        <div className='d-flex gap-2 p-1'>
                                                            <img src={RESUME_PLUS} height={16} className='cursor-pointer' onClick={(e) => addAward(ei)
                                                            } />
                                                            <img src={RESUME_MINUS} height={16} className='cursor-pointer' onClick={(e) => deleteAward(ei)
                                                            } />
                                                        </div>
                                                    </PopoverBody>
                                                </UncontrolledPopover>
                                                <div id={`popover-${ei}-awards`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-awards` ? null : `popover-${ei}-awards`)} className={`section `}>
                                                    <div className='cursor-pointer'>
                                                        <div className='d-flex gap-1'>
                                                            <div className="d-flex">
                                                                <div className='d-flex gap-1'>
                                                                    <img src={RESUME_DIAMOND} height={16} className='cursor-pointer my-auto' />
                                                                    <div id={`editable-award-name-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Award name" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }} onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableAward(ei, "award_name", text);
                                                                    }}>
                                                                    </div>

                                                                </div>
                                                                <div style={{ marginTop: "2px" }}>,</div>
                                                            </div>

                                                            <div className="d-flex gap-1">
                                                                <div id={`editable-award-received-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Received On" style={{ marginTop: "2px", fontSize: "15px", lineHeight: "21px", color: "#192745" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableAward(ei, "received_on", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </>)}


                                        </div>
                                    </div>}
                                    {externalLink?.length > 0 && <div className={`other-resume-part mt-3 section `}>
                                        <div className='LINKS' style={{ marginBottom: "6px", padding: "6px 12px" }}>
                                            <div className='editable-field-wrapper relative mb-1'>
                                                <div id="editable-link-title" contentEditable="true" className="editable-field-highlights text-field editable-field main-title" onKeyDown={(e) => onKeyDown(e)} placeHolder="LINKS" onInput={(e) => {
                                                    setExternalLinkTitle(e.target.innerHTML);
                                                }}>
                                                </div>
                                            </div>
                                            {externalLink?.map((item, ei) => <>
                                                {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>}
                                                <UncontrolledPopover
                                                    placement="top"
                                                    isOpen={openPopover === `popover-${ei}-link`}
                                                    target={`popover-${ei}-link`}
                                                >
                                                    <PopoverBody>
                                                        <div className='d-flex gap-2 p-1'>
                                                            <img src={RESUME_PLUS} height={16} className='cursor-pointer' onClick={(e) => addLink(ei)
                                                            } />
                                                            <img src={RESUME_MINUS} height={16} className='cursor-pointer' onClick={(e) => deleteLink(ei)
                                                            } />
                                                        </div>
                                                    </PopoverBody>
                                                </UncontrolledPopover>
                                                <div id={`popover-${ei}-link`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-link` ? null : `popover-${ei}-link`)}>
                                                    <div className='cursor-pointer'>
                                                        <div className='d-flex gap-1'>
                                                            <div className="d-flex">
                                                                <div id={`editable-link-name-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Link Type" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "700" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableLink(ei, "name", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                            {/* <div className="d-flex">
                                                                <div id={`editable-link-name-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Link" style={{ fontSize: "15px", marginTop: "2px", lineHeight: "21px", color: "#192745" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableLink(ei, "name", text);
                                                                }}>
                                                                </div>
                                                            </div> */}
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
        </div>

    )
}

export default ResumeTemplate1