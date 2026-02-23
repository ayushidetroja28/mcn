import { default as React, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Modal, ModalBody, ModalFooter, ModalHeader, PopoverBody, UncontrolledPopover } from "reactstrap";
import { RESUME_MINUS, RESUME_PLUS } from '../../../assets';
import { ButtonComponent } from '../../../components';
import './index.scss';
import { useSelector } from 'react-redux';
import { PreviewTemplate22 } from './PreviewTemplate22';


const ResumeTemplate22 = (props) => {
    const {
        profile, setSummaryTitle, setProfile, summaryTitle,
        experienceTitle, experienceDetails, setEditableExperience, setEditableExperienceProject, setEditableExperienceProjectSkills, deleteExp, addExp, setExperienceTitle,
        technicalSkillTitle, setTechnicalSkillTitle, technicalSkill, setEditableTechSkill, deleteTechSkill, addTechSkill, softSkillTitle, setSoftSkillTitle, softSkills, setEditableSoftSkill, deleteSoftSkill, addSoftSkill,
        educationTitle, setEducationTitle, educationDetails, setEditableEducation, deleteEducation, addEducation,
        awardTitle, setAwardTitle, awards, setEditableAward, deleteAward, addAward,
        externalLinkTitle, setExternalLinkTitle, externalLink, setEditableLink, deleteLink, addLink
    } = props
    const canvasRef = useRef(null);
    const { candidateProfileData } = useSelector((state) => state.auth);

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
                    <PreviewTemplate22 ref={componentRef} props={props} />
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
                <div className='resume-template22'>
                    <div style={{ position: "relative" }}>
                        <div id="main-resume-data" className="resume-renderer-page browser-resume-page browserResumePage " style={{ padding: "10px 50px 20px" }}>
                            <div className='resume-page-wrapper'>
                                <div style={{ position: "relative", zIndex: "2" }}>
                                    <div className="container-resume-22">
                                        <header className="header">
                                            <div className="header-content d-flex justify-content-between">
                                                <div className="contact-info">
                                                    <p className='text-white' id="editable-location" placeHolder="Location" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                        const text = e.currentTarget.textContent.trim();
                                                        if (text === "") {
                                                            e.currentTarget.innerHTML = "";
                                                        }
                                                        let p = { ...profile }
                                                        p.location = text
                                                        setProfile(p);
                                                    }}></p>
                                                    <p className='text-white' id="editable-phone" placeHolder="Mobile" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                        const text = e.currentTarget.textContent.trim();
                                                        if (text === "") {
                                                            e.currentTarget.innerHTML = "";
                                                        }
                                                        let p = { ...profile }
                                                        p.phone = text
                                                        setProfile(p);
                                                    }}></p>
                                                    <p className='text-white' id="editable-email" placeHolder="Email" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                        const text = e.currentTarget.textContent.trim();
                                                        if (text === "") {
                                                            e.currentTarget.innerHTML = "";
                                                        }
                                                        let p = { ...profile }
                                                        p.email = text
                                                        setProfile(p);
                                                    }}></p>
                                                </div>
                                                <div className="name-section">
                                                    <h2 className="name" id="editable-name" placeHolder="Full Name" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                        const text = e.currentTarget.textContent.trim();
                                                        if (text === "") {
                                                            e.currentTarget.innerHTML = "";
                                                        }
                                                        let p = { ...profile }
                                                        p.name = text
                                                        setProfile(p);
                                                    }}></h2>
                                                    <p className='text-white' id="editable-designation" placeHolder="The role you are applying for?" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                        const text = e.currentTarget.textContent.trim();
                                                        if (text === "") {
                                                            e.currentTarget.innerHTML = "";
                                                        }
                                                        let p = { ...profile }
                                                        p.designation = text
                                                        setProfile(p);
                                                    }}></p>
                                                </div>
                                            </div>
                                        </header>

                                        <main className="main-content">
                                            <section className="section">
                                                <h2 className="section-title" id="editable-summary-title" placeHolder="Professional Summary" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setSummaryTitle(text);
                                                }}></h2>
                                                <div className="summary" id='editable-professional-summary' placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting." contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    let p = { ...profile }
                                                    p.summary = text
                                                    setProfile(p);
                                                }}>
                                                </div>
                                            </section>

                                            {(experienceDetails?.length > 0) && <section className="section">
                                                <h2 className="section-title" id="editable-experience-title" placeHolder="Work Experience" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setExperienceTitle(text);
                                                }}></h2>

                                                {experienceDetails?.map((item, ei) => <>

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
                                                    <div className="job cursor-pointer" id={`popover-${ei}-exp`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-exp` ? null : `popover-${ei}-exp`)}>
                                                        <div className="job-header">
                                                            <div className='d-flex gap-2'>
                                                                <div className="job-title" id={`editable-experience-designation-${ei}`} contentEditable="true" placeHolder="Title" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "designation", text);
                                                                }}></div>
                                                                <div className="job-title">|</div>
                                                                <div className="job-title" id={`editable-experience-company-name-${ei}`} contentEditable="true" placeHolder="Company Name" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "company_name", text);
                                                                }}></div>
                                                            </div>
                                                            <div className='d-flex justify-content-between gap-2'>
                                                                <div className="job-date" id={`editable-experience-period-${ei}`} contentEditable="true" placeHolder="Date period" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "period", text);
                                                                }}></div>
                                                                <div className="job-date">
                                                                    |
                                                                </div>
                                                                <div className="job-date" id={`editable-experience-location-${ei}`} contentEditable="true" placeHolder="Location" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableExperience(ei, "location", text);
                                                                }}></div>
                                                            </div>
                                                        </div>
                                                        {item?.projects?.map((pro, pi) => <>
                                                            <div className="smallText ms-2">

                                                                <ul className="job-duties">
                                                                    <li style={{ color: "#666666" }} id={`editable-experience-project-summary-${ei}-${pi}`} contentEditable="true" placeHolder="Project Summary" onInput={(e) => {
                                                                        const text = e.currentTarget.textContent.trim();
                                                                        if (text === "") {
                                                                            e.currentTarget.innerHTML = "";
                                                                        }
                                                                        setEditableExperienceProject(ei, "projects", text, pi, "summary");
                                                                    }}></li>
                                                                </ul>
                                                                {pro?.skills?.length > 0 && <p className='d-flex'>
                                                                    <span className="bolded">Skills: </span>
                                                                    <div className='d-flex flex-nowrap ms-1'>
                                                                        {pro?.skills?.map((item, index) => <>
                                                                            <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`} contentEditable="true" placeHolder="Project Skill" onInput={(e) => {
                                                                                const text = e.currentTarget.textContent.trim();
                                                                                if (text === "") {
                                                                                    e.currentTarget.innerHTML = "";
                                                                                }
                                                                                setEditableExperienceProjectSkills(ei, "projects", text, pi, "skills", index);
                                                                            }}></div>
                                                                            {index !== (pro?.skills?.length - 1) && <div className='me-1'>,</div>}
                                                                        </>)}
                                                                    </div>
                                                                </p>}
                                                            </div>
                                                        </>)}
                                                    </div>

                                                </>)}


                                            </section>}
                                            {(educationDetails?.length > 0) && <section className="section">
                                                <h2 className="section-title" id="editable-education-title" placeHolder="Education" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setEducationTitle(text);
                                                }}></h2>

                                                {educationDetails?.map((item, ei) => <>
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
                                                    <div className="education-item cursor-pointer" id={`popover-${ei}-edu`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-edu` ? null : `popover-${ei}-edu`)} >
                                                        <div className="education-header">
                                                            <div className='d-flex gap-2'>
                                                                <div className="degree" id={`editable-education-degree-${ei}`} contentEditable="true" placeHolder="Degree" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "degree", text);
                                                                }}></div>
                                                                <div className="degree">|</div>
                                                                <div className="degree" id={`editable-education-course-${ei}`} contentEditable="true" placeHolder="Field of Study" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableEducation(ei, "course", text);
                                                                }}></div>

                                                            </div>
                                                            <div className="job-date" id={`editable-education-year-${ei}`} contentEditable="true" placeHolder="Complation year" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableEducation(ei, "year", text);
                                                            }}></div>
                                                        </div>
                                                        <div className='d-flex gap-2'>
                                                            <div className="school" id={`editable-education-university-${ei}`} contentEditable="true" placeHolder="University" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableEducation(ei, "university", text);
                                                            }}></div>
                                                            <div className="school">|</div>
                                                            <div className="school" id={`editable-education-college-${ei}`} contentEditable="true" placeHolder="College" onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                setEditableEducation(ei, "college", text);
                                                            }}></div>

                                                        </div>
                                                        <div className="education-description" id={`editable-education-country-${ei}`} contentEditable="true" placeHolder="Country" onInput={(e) => {
                                                            const text = e.currentTarget.textContent.trim();
                                                            if (text === "") {
                                                                e.currentTarget.innerHTML = "";
                                                            }
                                                            setEditableEducation(ei, "country", text);
                                                        }}>
                                                        </div>
                                                    </div>
                                                </>)}



                                            </section>}


                                            {(technicalSkill?.length > 0) && <section className="section">
                                                <h2 className="section-title" id="editable-techskill-title" placeHolder="SKILLS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setTechnicalSkillTitle(text);
                                                }}></h2>

                                                <div className="skills-grid">
                                                    {technicalSkill?.map((item, ei) => <>
                                                        <span key={ei} className="skill-category">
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
                                                            <span id={`popover-${ei}-techskill`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-techskill` ? null : `popover-${ei}-techskill`)} className='cursor-pointer skill'>
                                                                <span className="skill-name-resume" id={`editable-techskill-${ei}`} contentEditable="true" placeHolder="Skill" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableTechSkill(ei, text);
                                                                }}></span>
                                                            </span>
                                                        </span>
                                                    </>)}
                                                </div>

                                            </section>}

                                            {(softSkills?.length > 0) && <section className="section">
                                                <h2 className="section-title" id="editable-softskill-title" placeHolder="SOFT SKILLS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                    const text = e.currentTarget.textContent.trim();
                                                    if (text === "") {
                                                        e.currentTarget.innerHTML = "";
                                                    }
                                                    setSoftSkillTitle(text);
                                                }}></h2>

                                                <div className="skills-grid">
                                                    {softSkills?.map((item, ei) => <>
                                                        <span key={ei} className="skill-category">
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
                                                            <span id={`popover-${ei}-softskills`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-softskills` ? null : `popover-${ei}-softskills`)} className='cursor-pointer skill'>
                                                                <span className="skill-name-resume" id={`editable-softskill-${ei}`} contentEditable="true" placeHolder="Skill" onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEditableSoftSkill(ei, text);
                                                                }}></span>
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

        </div>

    )
}

export default ResumeTemplate22