import { default as React, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Modal, ModalBody, ModalFooter, ModalHeader, PopoverBody, UncontrolledPopover } from "reactstrap";
import { RESUME_MINUS, RESUME_PLUS } from '../../../assets';
import { ButtonComponent } from '../../../components';
import { PreviewTemplate3 } from "./PreviewTemplate3";
import './index.scss';


const ResumeTemplate3 = (props) => {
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
                    <PreviewTemplate3 ref={componentRef} props={props} />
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
                <div className='resume-template3'>
                    <div style={{ position: "relative" }}>
                        <div id="main-resume-data" className="resume-renderer-page browser-resume-page browserResumePage " style={{ padding: "10px 50px 20px" }}>
                            <div className='resume-page-wrapper'>
                                <div style={{ position: "relative", zIndex: "2" }}>
                                    <div className="container-resume-3">
                                        <div className="header">
                                            <h1 id="editable-name" placeHolder="Full Name" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                let p = { ...profile }
                                                p.name = text
                                                setProfile(p);
                                            }}></h1>
                                            <p id="editable-designation" placeHolder="The role you are applying for?" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                let p = { ...profile }
                                                p.designation = text
                                                setProfile(p);
                                            }}></p>
                                            <div className='d-flex justify-content-center align-items-center gap-1'>
                                                <p id="editable-location" placeHolder="Location" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    let p = { ...profile }
                                                    p.location = text
                                                    setProfile(p);
                                                }}></p>|<p id="editable-phone" className="info-text editable-field" placeHolder="Mobile" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    let p = { ...profile }
                                                    p.phone = text
                                                    setProfile(p);
                                                }}>  </p>|<p id="editable-email" placeHolder="Email" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    let p = { ...profile }
                                                    p.email = text
                                                    setProfile(p);
                                                }}></p>
                                            </div>
                                        </div>
                                        <div className="section">
                                            <h2 id="editable-summary-title" style={{ color: "#313131" }} placeHolder="Professional Summary" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                setSummaryTitle(text);
                                            }}></h2>
                                            <p id='editable-professional-summary' placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting." contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                let p = { ...profile }
                                                p.summary = text
                                                setProfile(p);
                                            }}></p>
                                        </div>
                                        {(experienceDetails?.length > 0) && <div className="section">
                                            <h2 id="editable-experience-title" placeHolder="Work Experience" className="editable-field" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                setExperienceTitle(text);
                                            }}></h2>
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
                                                            <div className='d-flex gap-1'>
                                                                <p id={`editable-experience-designation-${ei}`} contentEditable="true" className="job-title mb-0" placeHolder="Title" style={{ color: "#313131", fontSize: "16px" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "designation", text);
                                                                }}></p>
                                                                <div className='d-flex gap-1'>
                                                                    <p className='mb-0' style={{ color: "#313131", fontSize: "16px" }}>-</p>
                                                                    <p id={`editable-experience-company-name-${ei}`} contentEditable="true" className="job-title mb-0" placeHolder="Company Name" style={{ color: "#313131", fontSize: "16px" }} onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableExperience(ei, "company_name", text);
                                                                    }}></p>

                                                                </div>
                                                            </div>
                                                            <div className='d-flex gap-2'>
                                                                <span id={`editable-experience-period-${ei}`} contentEditable="true" className="job-period" placeHolder="Date period" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "period", text);
                                                                }}>
                                                                </span>
                                                                <div>|</div>
                                                                <div id={`editable-experience-location-${ei}`} contentEditable="true" className="job-period" placeHolder="Location" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "location", text);
                                                                }}>
                                                                </div>

                                                            </div>
                                                        </div>
                                                        {item?.projects?.map((pro, pi) => <>
                                                            <div className='mt-1 ms-2'>

                                                                <div className="editable-field-wrapper relative">
                                                                    <div id={`editable-experience-project-summary-${ei}-${pi}`} contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Project Summary" style={{ fontSize: "14px", lineHeight: "18px", color: "#313131", marginTop: "4px" }} onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableExperienceProject(ei, "projects", text, pi, "summary");
                                                                    }}>
                                                                    </div>
                                                                </div>
                                                                <ul>
                                                                    {pro?.skills?.map((item, index) => <>
                                                                        <li>
                                                                            <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`} contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Project Skill" style={{ fontSize: "13px", lineHeight: "16px", color: "#666666", marginTop: "4px" }} onInput={(e) => {
                                                                                const text = e.currentTarget.textContent.trim();
                                                                                if (text === "") {
                                                                                    e.currentTarget.innerHTML = "";
                                                                                }
                                                                                setEditableExperienceProjectSkills(ei, "projects", text, pi, "skills", index);
                                                                            }}>

                                                                            </div>
                                                                        </li>
                                                                    </>)}
                                                                </ul>
                                                            </div>
                                                        </>)}
                                                    </div>
                                                </div>
                                            </>)}
                                        </div>}
                                        {(educationDetails?.length > 0) && <div className="section">
                                            <h2 id="editable-education-title" placeHolder="Education" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                setEducationTitle(text);
                                            }}></h2>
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
                                                            <div className='d-flex gap-1'>
                                                                <div className='d-flex gap-1'>
                                                                    <div id={`editable-education-degree-${ei}`} contentEditable="true" className="job-title" placeHolder="Degree" onInput={(e) => {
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
                                                                    <div id={`editable-education-course-${ei}`} contentEditable="true" className="job-title editable-field" placeHolder="Field of Study" onInput={(e) => {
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
                                                                <div className='d-flex'>
                                                                    <div className="d-flex">
                                                                        <div id={`editable-education-year-${ei}`} contentEditable="true" className="job-period" placeHolder="Complation year" onInput={(e) => {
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
                                                                    <div id={`editable-education-country-${ei}`} contentEditable="true" className="job-period" placeHolder="Country" onInput={(e) => {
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
                                                        <div className='d-flex gap-1'>
                                                            <div className="d-flex gap-1">
                                                                <div id={`editable-education-university-${ei}`} contentEditable="true" className="editable-field" placeHolder="University" style={{ fontSize: "12px", lineHeight: "17px", color: "#666666", marginTop: "4px", fontWeight: "500" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "university", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                            <div className="my-auto">-</div>
                                                            <div className="d-flex gap-1">
                                                                <div id={`editable-education-college-${ei}`} contentEditable="true" className="editable-field" placeHolder="College" style={{ fontSize: "12px", lineHeight: "17px", color: "#666666", marginTop: "4px", fontWeight: "500" }} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "college", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                </div>
                                            </>)}
                                        </div>}
                                        {(technicalSkill?.length > 0) && <div className="section skills">
                                            <h2 id="editable-techskill-title" placeHolder="SKILLS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                setTechnicalSkillTitle(text);
                                            }}></h2>
                                            <ul>
                                                {technicalSkill?.map((item, ei) => <>
                                                    <li key={ei}>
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
                                                        <div id={`popover-${ei}-techskill`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-techskill` ? null : `popover-${ei}-techskill`)} className='cursor-pointer'>
                                                            <div id={`editable-techskill-${ei}`} contentEditable="true" placeHolder="Skill" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableTechSkill(ei, text);
                                                            }}>
                                                            </div>
                                                        </div>
                                                    </li>
                                                </>)}
                                                <li>JavaScript (React, Angular)</li>
                                                <li>HTML, CSS, TypeScript, Bootstrap</li>
                                                <li>Python (Flask, Django)</li>
                                                <li>Node.js, Express.js</li>
                                                <li>MySQL, MongoDB, Redis, PostgreSQL</li>
                                                <li>AI/ML: NumPy, SciPy, Scikit-learn, TensorFlow</li>
                                                <li>Agile/Scrum</li>
                                            </ul>
                                        </div>}
                                        {(softSkills?.length > 0) && <div className="section skills">
                                            <h2 id="editable-softskill-title" placeHolder="SOFT SKILLS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                setSoftSkillTitle(text);
                                            }}></h2>
                                            <ul>
                                                {softSkills?.map((item, ei) => <>
                                                    <li key={ei}>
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
                                                        <div id={`popover-${ei}-softskills`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-softskills` ? null : `popover-${ei}-softskills`)} className='cursor-pointer'>
                                                            <div id={`editable-softskill-${ei}`} contentEditable="true" placeHolder="Skill" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableSoftSkill(ei, text);
                                                            }}>
                                                            </div>
                                                        </div>
                                                    </li>
                                                </>)}
                                            </ul>
                                        </div>}
                                        {(awards?.length > 0) && <div className="section">
                                            <h2 id="editable-award-title" placeHolder="ACHIEVEMENTS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                setAwardTitle(text);
                                            }}></h2>
                                            <ul>
                                                {awards?.map((item, ei) => <>
                                                    {/* {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>} */}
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
                                                    <li id={`popover-${ei}-awards`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-awards` ? null : `popover-${ei}-awards`)}>
                                                        <div className='cursor-pointer d-flex justify-content-between'>
                                                            <div className='d-flex'>
                                                                <div id={`editable-award-name-${ei}`} contentEditable="true" className="job-title" placeHolder="Award name" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableAward(ei, "award_name", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                            <div className='d-flex gap-1'>
                                                                <div id={`editable-award-received-${ei}`} contentEditable="true" className="job-period" placeHolder="Received On" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableAward(ei, "received_on", text);
                                                                }}>
                                                                </div>
                                                            </div>

                                                        </div>
                                                    </li>
                                                </>)}
                                            </ul>
                                        </div>}
                                        {(externalLink?.length > 0) && <div className="section">
                                            <h2 id="editable-link-title" placeHolder="Links" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                const text = e.currentTarget.textContent.trim();
                                                if (text === "") {
                                                    e.currentTarget.innerHTML = "";
                                                }
                                                setExternalLinkTitle(text);
                                            }}></h2>
                                            <ul>
                                                {externalLink?.map((item, ei) => <>
                                                    {/* {ei !== 0 && <div style={{ margin: "7px 12px", position: "relative", top: "2px" }}><div className="SeparatorDefault-module_itemSeparator__IYI4c"></div></div>} */}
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
                                                    <li id={`popover-${ei}-links`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-links` ? null : `popover-${ei}-links`)}>
                                                        <div className='cursor-pointer d-flex justify-content-between'>
                                                            <div className='d-flex'>
                                                                <div id={`editable-link-name-${ei}`} contentEditable="true" className="job-title" placeHolder="Link" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableLink(ei, "link", text);
                                                                }}>
                                                                </div>
                                                            </div>
                                                            {/* <div className='d-flex gap-1'>
                                                                <div id={`editable-link-name-${ei}`} contentEditable="true" className="job-period" placeHolder="Link" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableLink(ei, "link", text);
                                                                }}>
                                                                </div>
                                                            </div> */}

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

    )
}

export default ResumeTemplate3