import { default as React, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Modal, ModalBody, ModalFooter, ModalHeader, PopoverBody, UncontrolledPopover } from "reactstrap";
import { RESUME_MINUS, RESUME_PLUS } from '../../../assets';
import { ButtonComponent } from '../../../components';
import { PreviewTemplate4 } from "./PreviewTemplate4";
import './index.scss';


const ResumeTemplate4 = (props) => {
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
                    <PreviewTemplate4 ref={componentRef} props={props} />
                </ModalBody>
                <ModalFooter>
                    <ButtonComponent name="DOWNLOAD" color="primary" id="crop_image_submit" onClick={printFn} />
                </ModalFooter>

            </Modal>
        </>
    )

    return (
        <div >
            <div className='pb-2 d-flex justify-content-end align-items-end'>
                <ButtonComponent name="PREVIEW" onClick={() => setModal(true)} />
            </div>
            {modal && <MainModal />}
            <div className="resume-editor-content-box center-block" ref={targetRef}>
                <div className='resume-template4'>
                    <div style={{ position: "relative" }}>
                        <div id="main-resume-data" className="resume-renderer-page browser-resume-page browserResumePage " style={{ padding: "10px 50px 20px" }}>
                            <div className='resume-page-wrapper'>
                                <div style={{ position: "relative", zIndex: "2" }}>
                                    <div className="resume-container4">
                                        <div className="left-section">
                                            <h2 id="editable-name" placeHolder="Full Name" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                let p = { ...profile }
                                                p.name = text
                                                setProfile(p);
                                            }}></h2>

                                            {(technicalSkill?.length > 0) && <div className="skills-title">
                                                <h3 id="editable-techskill-title" placeHolder="SKILLS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setTechnicalSkillTitle(text);
                                                }}></h3>
                                                {technicalSkill?.map((item, ei) => <>
                                                    <span key={ei}>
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
                                                        <span id={`popover-${ei}-techskill`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-techskill` ? null : `popover-${ei}-techskill`)} className='cursor-pointer '>
                                                            <span className='position-relative'>
                                                                <span id={`editable-techskill-${ei}`} contentEditable="true" placeHolder="Skill" className='skills' onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableTechSkill(ei, text);
                                                                }}>
                                                                </span>
                                                            </span>
                                                        </span>
                                                    </span>
                                                </>)}
                                            </div>}
                                            {(softSkills?.length > 0) && <div className="skills-title">
                                                <h3 id="editable-softskill-title" placeHolder="SOFT SKILLS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setSoftSkillTitle(text);
                                                }}></h3>
                                                {softSkills?.map((item, ei) => <>
                                                    <span key={ei}>
                                                        <UncontrolledPopover
                                                            placement="top"
                                                            isOpen={openPopover === `popover-${ei}-softskills`}
                                                            target={`popover-${ei}-softskills`}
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
                                                        <span id={`popover-${ei}-softskills`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-softskills` ? null : `popover-${ei}-softskills`)} className='cursor-pointer position-relative'>
                                                            <span id={`editable-softskill-${ei}`} contentEditable="true" placeHolder="Skill" className='skills' onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableSoftSkill(ei, text);
                                                            }}>
                                                            </span>
                                                        </span>
                                                    </span>
                                                </>)}
                                            </div>}

                                            {(awards?.length > 0) && <div className="key-achievements">
                                                <h3 id="editable-award-title" placeHolder="ACHIEVEMENTS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setAwardTitle(text);
                                                }}></h3>
                                                {awards?.map((item, ei) => <>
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
                                                    <div id={`popover-${ei}-awards`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-awards` ? null : `popover-${ei}-awards`)}>
                                                        <div className='cursor-pointer mb-1'>
                                                            <p id={`editable-award-name-${ei}`} style={{ fontWeight: "700" }} contentEditable="true" placeHolder="Award name" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableAward(ei, "award_name", text);
                                                            }}>

                                                            </p>
                                                            <p className='left-section-sub' id={`editable-award-received-${ei}`} contentEditable="true" placeHolder="Received On" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableAward(ei, "received_on", text);
                                                            }}></p>


                                                        </div>
                                                    </div>
                                                </>)}

                                            </div>}
                                            {(externalLink?.length > 0) && <div className="key-achievements">
                                                <h3 id="editable-link-title" placeHolder="Links" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setExternalLinkTitle(text);
                                                }}></h3>
                                                {externalLink?.map((item, ei) => <>
                                                    <UncontrolledPopover
                                                        placement="top"
                                                        isOpen={openPopover === `popover-${ei}-links`}
                                                        target={`popover-${ei}-links`}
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
                                                    <div id={`popover-${ei}-links`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-links` ? null : `popover-${ei}-links`)}>
                                                        <div className='cursor-pointer mb-1'>
                                                            <p className='left-section-sub' id={`editable-link-name-${ei}`} contentEditable="true" placeHolder="Link" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableLink(ei, "link", text);
                                                            }}></p>

                                                        </div>
                                                    </div>
                                                </>)}

                                            </div>}

                                        </div>
                                        <div className="right-section">
                                            <div className="title" id="editable-designation" placeHolder="The role you are applying for?" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                let p = { ...profile }
                                                p.designation = text
                                                setProfile(p);
                                            }}></div>
                                            <div className='d-flex gap-1'>
                                                <div className='contact-info'>
                                                    ✉
                                                </div>
                                                <div className="contact-info" id="editable-email" placeHolder="Email" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    let p = { ...profile }
                                                    p.email = text
                                                    setProfile(p);
                                                }}></div>
                                                <div className='contact-info d-flex'>| </div>
                                                <div className='contact-info d-flex'>📞</div>
                                                <div className="contact-info" id="editable-phone" placeHolder="Mobile" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    let p = { ...profile }
                                                    p.phone = text
                                                    setProfile(p);
                                                }}></div>
                                                <div className='contact-info d-flex'>| </div>
                                                <div className='contact-info d-flex'>📍</div>
                                                <div className="contact-info" id="editable-location" placeHolder="Location" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    let p = { ...profile }
                                                    p.location = text
                                                    setProfile(p);
                                                }}></div>
                                            </div>
                                            <div className="summary">
                                                <h3 id="editable-summary-title" placeHolder="Professional Summary" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setSummaryTitle(text);
                                                }}></h3>
                                                <div className='description' id='editable-professional-summary' placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting." contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    let p = { ...profile }
                                                    p.summary = text
                                                    setProfile(p);
                                                }}></div>
                                            </div>
                                            {(experienceDetails?.length > 0) && <div className="experience">
                                                <h3 id="editable-experience-title" placeHolder="Work Experience" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setExperienceTitle(text);
                                                }}></h3>

                                                {experienceDetails?.map((item, ei) => <>
                                                    {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", height: "6px" }}><div className=""></div></div>}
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
                                                    <div id={`popover-${ei}-exp`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-exp` ? null : `popover-${ei}-exp`)} className={`xp-item`}>
                                                        <div className='cursor-pointer'>
                                                            <div className='d-flex justify-content-between'>
                                                                <div className='exp-designation' id={`editable-experience-designation-${ei}`} contentEditable="true" placeHolder="Title" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "designation", text);
                                                                }}></div>
                                                                <div className='exp-period-location' id={`editable-experience-period-${ei}`} contentEditable="true" placeHolder="Date period" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "period", text);
                                                                }}></div>
                                                            </div>
                                                            <div className='d-flex justify-content-between mt-1'>
                                                                <div className='exp-company-name' id={`editable-experience-company-name-${ei}`} contentEditable="true" placeHolder="Company Name" style={{ color: "#313131", fontSize: "16px" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "company_name", text);
                                                                }}></div>
                                                                <div className='exp-period-location' id={`editable-experience-location-${ei}`} contentEditable="true" placeHolder="Location" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "location", text);
                                                                }}></div>
                                                            </div>
                                                            {item?.projects?.map((pro, pi) => <>
                                                                <div className='d-flex flex-column mt-1'>

                                                                    <div className='description' id={`editable-experience-project-summary-${ei}-${pi}`} contentEditable="true" placeHolder="Project Summary" onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableExperienceProject(ei, "projects", text, pi, "summary");
                                                                    }}></div>
                                                                    <div className='mt-1'>
                                                                        <ul>
                                                                            {pro?.skills?.map((item, index) => <>
                                                                                <li className='exp-skill' id={`editable-experience-project-skills-${ei}-${pi}-${index}`} contentEditable="true" placeHolder="Project Skill" onInput={(e) => {
                                                                                    const text = e.currentTarget.textContent.trim();
                                                                                    if (text === "") {
                                                                                        e.currentTarget.innerHTML = "";
                                                                                    }
                                                                                    setEditableExperienceProjectSkills(ei, "projects", text, pi, "skills", index);
                                                                                }}></li>
                                                                            </>)}
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            </>)}
                                                        </div>
                                                    </div>
                                                </>)}
                                            </div>}
                                            {(educationDetails?.length > 0) && <div className="education">
                                                <h3 id="editable-education-title" placeHolder="Education" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setEducationTitle(text);
                                                }}></h3>
                                                {educationDetails?.map((item, ei) => <>
                                                    {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", height: "6px" }}><div className=""></div></div>}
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
                                                    <div id={`popover-${ei}-edu`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-edu` ? null : `popover-${ei}-edu`)} >
                                                        <div className='cursor-pointer'>
                                                            <div className='d-flex justify-content-between'>
                                                                <div className='exp-designation' id={`editable-education-degree-${ei}`} contentEditable="true" placeHolder="Degree" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "degree", text);
                                                                }}></div>

                                                                <div className='exp-period-location' id={`editable-education-year-${ei}`} contentEditable="true" placeHolder="Complation year" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "year", text);
                                                                }}></div>
                                                            </div>
                                                            <div className='d-flex gap-1 mt-1'>
                                                                <div className='exp-designation' id={`editable-education-course-${ei}`} contentEditable="true" placeHolder="Field of Study" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "course", text);
                                                                }}></div>
                                                            </div>
                                                            <div className='d-flex justify-content-between mt-1'>
                                                                <div className='exp-company-name' id={`editable-education-university-${ei}`} contentEditable="true" placeHolder="University" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "university", text);
                                                                }}></div>
                                                                <div className='exp-period-location' id={`editable-education-country-${ei}`} contentEditable="true" placeHolder="Country" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "country", text);
                                                                }}></div>
                                                            </div>
                                                            <div className='exp-company-name mt-1' id={`editable-education-college-${ei}`} contentEditable="true" placeHolder="College" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableEducation(ei, "college", text);
                                                            }}></div>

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

        </div>

    )
}

export default ResumeTemplate4