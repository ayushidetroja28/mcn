import { default as React, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Modal, ModalBody, ModalFooter, ModalHeader, PopoverBody, UncontrolledPopover } from "reactstrap";
import { RESUME_MINUS, RESUME_PLUS } from '../../../assets';
import { ButtonComponent } from '../../../components';
import { PreviewTemplate2 } from "./PreviewTemplate2";
import './index.scss';


const ResumeTemplate2 = (props) => {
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
                    <PreviewTemplate2 ref={componentRef} props={props} />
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
                <div className='resume-template2'>
                    <div style={{ position: "relative" }}>
                        <div id="main-resume-data" className="resume-renderer-page browser-resume-page browserResumePage " style={{ padding: "10px 50px 20px" }}>
                            <div className='resume-page-wrapper'>
                                <div style={{ position: "relative", zIndex: "2" }}>
                                    <div className="sheet">
                                        <div className="two-column resume">
                                            <section className="resume__section resume__header">
                                                <div className="resume__content">
                                                    <div id="editable-name" className='h1 editable-field' placeHolder="Full Name" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                        const text = e.currentTarget.textContent.trim();
                                                        if (text === "") {
                                                            e.currentTarget.innerHTML = "";
                                                        }
                                                        let p = { ...profile }
                                                        p.name = text
                                                        setProfile(p);
                                                    }}></div>
                                                    <div className="info-item">
                                                        <div id="editable-location" className="info-text" placeHolder="Location" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                            const text = e.currentTarget.textContent.trim();
                                                            if (text === "") {
                                                                e.currentTarget.innerHTML = "";
                                                            }
                                                            let p = { ...profile }
                                                            p.location = text
                                                            setProfile(p);
                                                        }}></div>
                                                    </div>
                                                    <div className="info-item">
                                                        <div id="editable-designation" className="info-text" placeHolder="The role you are applying for?" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                            const text = e.currentTarget.textContent.trim();
                                                            if (text === "") {
                                                                e.currentTarget.innerHTML = "";
                                                            }
                                                            let p = { ...profile }
                                                            p.designation = text
                                                            setProfile(p);
                                                        }}></div>
                                                    </div>
                                                    <div className="info-item">
                                                        <div id="editable-email" className="info-text" placeHolder="Email" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                            const text = e.currentTarget.textContent.trim();
                                                            if (text === "") {
                                                                e.currentTarget.innerHTML = "";
                                                            }
                                                            let p = { ...profile }
                                                            p.email = text
                                                            setProfile(p);
                                                        }}></div>
                                                    </div>
                                                    <div className="info-item" >
                                                        <div id="editable-phone" className="info-text editable-field" placeHolder="Mobile" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                            const text = e.currentTarget.textContent.trim();
                                                            if (text === "") {
                                                                e.currentTarget.innerHTML = "";
                                                            }
                                                            let p = { ...profile }
                                                            p.phone = text
                                                            setProfile(p);
                                                        }}></div>
                                                    </div>
                                                </div>
                                            </section>

                                            <div className="resume__columns">
                                                <div className="resume__main">
                                                    <section className="resume__section resume__summary">
                                                        <div className="resume__content">
                                                            <div className="resume__section-title">
                                                                <i className="fa fa-pencil-square-o"></i>
                                                                <h2 id="editable-summary-title" className="editable-field" placeHolder="Professional Summary" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setSummaryTitle(text);
                                                                }}></h2>
                                                            </div>
                                                            <p id='editable-professional-summary' className="editable-field" placeHolder="Briefly explain why you're a great fit for the role - use the AI assistant to tailor this summary for each job posting." style={{ textAlign: "left", fontSize: "13px", lineHeight: "16px", marginTop: "4px" }} contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                                const text = e.currentTarget.textContent.trim();
                                                                if (text === "") {
                                                                    e.currentTarget.innerHTML = "";
                                                                }
                                                                let p = { ...profile }
                                                                p.summary = text
                                                                setProfile(p);
                                                            }}></p>
                                                        </div>
                                                    </section>

                                                    {(experienceDetails?.length > 0) && <section className="resume__section resume__experience">
                                                        <div className="resume__content">
                                                            <div className="resume__section-title">
                                                                <i className="fa fa-briefcase"></i>
                                                                <h2 id="editable-experience-title" placeHolder="Employment History" className="editable-field" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setExperienceTitle(text);
                                                                }}></h2>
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
                                                                <div id={`popover-${ei}-exp`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-exp` ? null : `popover-${ei}-exp`)} className={`xp-item`}>
                                                                    <div className='cursor-pointer'>
                                                                        <div className="d-flex gap-2">
                                                                            <div id={`editable-experience-designation-${ei}`} contentEditable="true" className="xp-job editable-field" placeHolder="Title" onInput={(e) => {
                                                                                const text = e.currentTarget.textContent.trim();
                                                                                if (text === "") {
                                                                                    e.currentTarget.innerHTML = "";
                                                                                }
                                                                                setEditableExperience(ei, "designation", text);
                                                                            }}>
                                                                            </div>
                                                                            <div className="d-flex gap-1">
                                                                                @
                                                                                <div id={`editable-experience-company-name-${ei}`} contentEditable="true" className="xp-job editable-field" placeHolder="Company Name" onInput={(e) => {
                                                                                    const text = e.currentTarget.textContent.trim();
                                                                                    if (text === "") {
                                                                                        e.currentTarget.innerHTML = "";
                                                                                    }
                                                                                    setEditableExperience(ei, "company_name", text);
                                                                                }}>
                                                                                </div>
                                                                            </div>
                                                                        </div>

                                                                        <div className='d-flex gap-2'>

                                                                            <div id={`editable-experience-period-${ei}`} contentEditable="true" className="xp-date editable-field" placeHolder="Date period" onInput={(e) => {
                                                                                const text = e.currentTarget.textContent.trim();
                                                                                if (text === "") {
                                                                                    e.currentTarget.innerHTML = "";
                                                                                }
                                                                                setEditableExperience(ei, "period", text);
                                                                            }}>
                                                                            </div>

                                                                            <div id={`editable-experience-location-${ei}`} contentEditable="true" className="xp-date editable-field" placeHolder="Location" onInput={(e) => {
                                                                                const text = e.currentTarget.textContent.trim();
                                                                                if (text === "") {
                                                                                    e.currentTarget.innerHTML = "";
                                                                                }
                                                                                setEditableExperience(ei, "location", text);
                                                                            }}>
                                                                            </div>

                                                                        </div>

                                                                        {item?.projects?.map((pro, pi) => <>
                                                                            <div className='mt-1'>

                                                                                <div className="editable-field-wrapper relative">
                                                                                    <div id={`editable-experience-project-summary-${ei}-${pi}`} contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Project Summary" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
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
                                                                                            <div id={`editable-experience-project-skills-${ei}-${pi}-${index}`} contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Project Skill" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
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



                                                        </div>
                                                    </section>}

                                                    {(educationDetails?.length > 0) && <section className="resume__section resume__experience">
                                                        <div className="resume__content">
                                                            <div className="resume__section-title">
                                                                <i className="fa fa-briefcase"></i>
                                                                <h2 id="editable-education-title" placeHolder="Education History" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setEducationTitle(text);
                                                                }}></h2>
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
                                                                <div id={`popover-${ei}-edu`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-edu` ? null : `popover-${ei}-edu`)} >
                                                                    <div className='cursor-pointer xp-item'>
                                                                        <div className='d-flex gap-1'>
                                                                            <div className='d-flex gap-1'>

                                                                                <div id={`editable-education-degree-${ei}`} contentEditable="true" className="xp-job" placeHolder="Degree" onInput={(e) => {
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
                                                                                <div id={`editable-education-course-${ei}`} contentEditable="true" className="xp-job editable-field" placeHolder="Field of Study" onInput={(e) => {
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
                                                                                <div id={`editable-education-university-${ei}`} contentEditable="true" className="xp-job editable-field" placeHolder="University" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "500" }} onInput={(e) => {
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
                                                                                <div id={`editable-education-college-${ei}`} contentEditable="true" className="xp-job editable-field" placeHolder="College" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "500" }} onInput={(e) => {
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
                                                                                    <div id={`editable-education-year-${ei}`} contentEditable="true" className="xp-date editable-field" placeHolder="Complation year" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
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
                                                                                <div id={`editable-education-country-${ei}`} contentEditable="true" className="xp-date editable-field" placeHolder="Country" style={{ fontSize: "12px", lineHeight: "15px", color: "#192745", marginTop: "4px" }} onInput={(e) => {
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
                                                    </section>}

                                                    {(awards?.length > 0) && <section className="resume__section resume__experience">
                                                        <div className="resume__content">
                                                            <div className="resume__section-title">
                                                                <i className="fa fa-briefcase"></i>
                                                                <h2 id="editable-award-title" placeHolder="ACHIEVEMENTS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setAwardTitle(text);
                                                                }}></h2>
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
                                                                <div id={`popover-${ei}-awards`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-awards` ? null : `popover-${ei}-awards`)} >
                                                                    <div className='cursor-pointer xp-item'>
                                                                        <div className="d-flex gap-1">
                                                                            <div className='d-flex'>
                                                                                <div className='d-flex gap-1'>

                                                                                    <div id={`editable-award-name-${ei}`} contentEditable="true" className="xp-job" placeHolder="Award name" onInput={(e) => {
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
                                                                            <div className='d-flex gap-1'>
                                                                                <div className="d-flex gap-1">
                                                                                    <div id={`editable-award-received-${ei}`} contentEditable="true" className="xp-job editable-field" placeHolder="Received On" onInput={(e) => {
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
                                                                </div>
                                                            </>)}
                                                        </div>
                                                    </section>}


                                                </div>

                                                <div className="resume__side">
                                                    {technicalSkill?.length > 0 && <section className="resume__section resume__skills">
                                                        <div className="resume__content">
                                                            <div className="resume__section-title">
                                                                <i className="fa fa-align-center"></i>
                                                                <h2 id="editable-techskill-title" placeHolder="TECHNICAL SKILLS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setTechnicalSkillTitle(text);
                                                                }}></h2>
                                                            </div>
                                                            <ul className="grid-container">
                                                                {technicalSkill?.map((item, ei) => <>
                                                                    <li key={ei} className="grid-item">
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
                                                                                <div className="extra">
                                                                                    <div id={`editable-techskill-${ei}`} contentEditable="true" className="editable-field extra-info" placeHolder="Technical Skill" style={{ fontSize: "14px", lineHeight: "17px", color: "#192745", marginTop: "4px", fontWeight: "500" }} onInput={(e) => {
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
                                                    </section>}
                                                    {softSkills?.length > 0 && <section className="resume__section resume__skills">
                                                        <div className="resume__content">
                                                            <div className="resume__section-title">
                                                                <i className="fa fa-align-center"></i>
                                                                <h2 id="editable-softskill-title" placeHolder="SOFT SKILLS" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setSoftSkillTitle(text);
                                                                }}></h2>
                                                            </div>
                                                            <ul className="grid-container">
                                                                {softSkills?.map((item, ei) => <>
                                                                    <li key={ei} className="grid-item">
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
                                                                        <div id={`popover-${ei}-softskills`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-softskills` ? null : `popover-${ei}-softskills`)} >
                                                                            <div className='cursor-pointer'>
                                                                                <div className="extra">
                                                                                    <div id={`editable-softskill-${ei}`} contentEditable="true" className="editable-field extra-info" placeHolder="Soft Skill" style={{ fontSize: "14px", lineHeight: "17px", color: "#192745", marginTop: "4px", fontWeight: "500" }} onInput={(e) => {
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
                                                    </section>}
                                                    {externalLink?.length > 0 && <section className="resume__section resume__skills">
                                                        <div className="resume__content">
                                                            <div className="resume__section-title">
                                                                <i className="fa fa-align-center"></i>
                                                                <h2 id="editable-link-title" placeHolder="Links" contentEditable="true" onKeyDown={(e) => onKeyDown(e)} onInput={(e) => {
                                                                    const text = e.currentTarget.textContent.trim();
                                                                    if (text === "") {
                                                                        e.currentTarget.innerHTML = "";
                                                                    }
                                                                    setExternalLinkTitle(text);
                                                                }}></h2>
                                                            </div>
                                                            <ul className="grid-container">
                                                                {externalLink?.map((item, ei) => <>
                                                                    <li key={ei} className="grid-item">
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
                                                                        <div id={`popover-${ei}-link`} onClick={() => setOpenPopover(openPopover === `popover-${ei}-link` ? null : `popover-${ei}-link`)} >
                                                                            <div className='cursor-pointer'>
                                                                                <div className='d-flex gap-1'>
                                                                                    <div className="d-flex">
                                                                                        <div id={`editable-link-name-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Link Type" style={{ fontSize: "14px", lineHeight: "17px", color: "#3c6df0", marginTop: "4px", fontWeight: "500" }} onInput={(e) => {
                                                                                            const text = e.currentTarget.textContent.trim();
                                                                                            if (text === "") {
                                                                                                e.currentTarget.innerHTML = "";
                                                                                            }
                                                                                            setEditableLink(ei, "link", text);
                                                                                        }}>
                                                                                        </div>
                                                                                    </div>
                                                                                    {/* <div className="d-flex">
                                                                                        <div id={`editable-link-name-${ei}`} spellcheck="false" contentEditable="true" className="editable-field-highlights text-field editable-field" placeHolder="Link" style={{ fontSize: "15px", marginTop: "2px", lineHeight: "21px", color: "#192745" }} onInput={(e) => {
                                                                                            const text = e.currentTarget.textContent.trim();
                                                                                            if (text === "") {
                                                                                                e.currentTarget.innerHTML = "";
                                                                                            }
                                                                                            setEditableLink(ei, "link", text);
                                                                                        }}>
                                                                                        </div>
                                                                                    </div> */}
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

        </div>

    )
}

export default ResumeTemplate2