import React, { useEffect, useRef } from 'react'
import './index.scss';
import { ButtonComponent } from '../../../../components';
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useSelector } from 'react-redux';
import { postPersonalInfo } from '../../../../services/slices/personalInfoSlice';
import { useDispatch } from 'react-redux';

const HTML1 = () => {
    const canvasRef = useRef(null);
    const dispatch = useDispatch();
    const { candidateProfileData } = useSelector((state) => state.auth);
    const { response } = useSelector((state) => state?.personalInfo?.data);
    console.log("-----response-------", response);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const headers = {
            headers: { Authorization: `Bearer ${token}` },
        };
        dispatch(postPersonalInfo(headers));
    }, []);

    const handleDownload = async () => {
        const element = canvasRef.current;

        if (!element) return;

        // Capture the resume as an image
        const canvas = await html2canvas(element, { scale: 2, useCORS: true });
        const imgData = canvas.toDataURL("image/png");

        // Create a PDF with A4 size
        const pdf = new jsPDF("p", "mm", "a4");
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        let yPosition = 0;

        pdf.addImage(imgData, "PNG", 0, yPosition, imgWidth, imgHeight);

        // If content overflows, add new pages
        let heightLeft = imgHeight;
        while (heightLeft > pageHeight) {
            yPosition -= pageHeight;
            pdf.addPage();
            pdf.addImage(imgData, "PNG", 0, yPosition, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        // Save the PDF
        pdf.save("resume.pdf");

    };

    return (
        <div>
            <div className='p-5 d-flex justify-content-end align-items-end'>
                <ButtonComponent name="DOWNLOAD RESUME" onClick={handleDownload} />
            </div>
            <div className='resume-template1' ref={canvasRef}>

                <div id="inner-nav"></div>
                <div id="container">
                    <div id="profile">
                        <p id="name">{response?.personal_details?.first_name} {response?.personal_details?.last_name}<br /><span id="email">{response?.personal_details?.email}</span></p>
                        <p id="designation"><b>{candidateProfileData?.current_designation || ""}</b><br /><span id="college">{candidateProfileData?.current_company_name || ""}, Allahabad, Prayagraj, India</span></p>
                        <div id="social-links"><a href="#"><i className="fab fa-facebook-f stroke-transparent"></i></a><a><i className="fab fa-twitter stroke-transparent"></i></a><a><i className="fab fa-linkedin-in stroke-transparent"></i></a><a><i className="fab fa-github stroke-transparent"></i></a></div>

                        <hr width="100%" />
                        <div id="about">
                            <p style={{ display: 'inline' }}>About</p>
                            <a href="#"><i className="fas fa-pen stroke-transparent-blue"></i></a>
                        </div>
                        <p id="year-graduation">Expected Year of Graduation<br /><strong>March, 2014</strong></p>
                        <p id="education">Education<br /><strong>Doctorate, Indian Institute of Information Technology-Allahabad</strong></p>
                        <p id="more-about">More about me<br /><span>DUGC of Computer Science & Engineering Department</span></p>
                        <p id="telephone">Telephone<br /><strong>{candidateProfileData?.mobile}</strong></p>
                    </div>
                    <div id="info-cards">
                        <div className="card">
                            <p><i className="fas fa-briefcase stroke-transparent"></i>&nbsp;&nbsp;&nbsp;Technical Skills</p>
                            <div>
                                {response?.technical_skills?.skill?.map((skill, i) => {
                                    return (
                                        <div className='border border-1 rounded rounded-1 border-secondary float-start px-1 shadow shadow-sm me-2 mt-1' key={i}>{skill.name}
                                        </div>
                                    );
                                })}

                            </div>
                        </div>
                        <div className="card">
                            <p><i className="fas fa-briefcase stroke-transparent"></i>&nbsp;&nbsp;&nbsp;Soft Skills</p>
                            <div>
                                {response?.softskills?.softskills?.split(",")?.map((skill, i) => {
                                    return (
                                        <div className='border border-1 rounded rounded-1 border-secondary float-start px-1 shadow shadow-sm me-2 mt-1' key={i}>{skill}
                                        </div>
                                    );
                                })}

                            </div>
                        </div>
                        <div className="card">
                            <p><i className="fas fa-briefcase stroke-transparent"></i>&nbsp;&nbsp;&nbsp;Work Experience</p>
                            <ul>
                                {response?.experience_details?.work_details?.map((item) => <li className='mt-2'><span><b>{item?.designation}</b></span><br /><p className="tags"> {item?.company_name}<br /><span>{item?.zip_code ? (item?.zip_code + ", ") : ""}{item?.city ? (item?.city + ", ") : ""}{item?.country ? (item?.country) : ""} | <span>{item?.start_date ? item?.start_date : ''} {item?.is_current_company === 1 ? (' - Current') : (item?.end_date ? (" - " + item?.end_date) : "")}</span></span></p>

                                    <ul>
                                        {item?.projects?.map((pro) => <li>
                                            <p>
                                                <span><strong>{pro?.title} </strong></span>
                                                <span>{pro?.desc ? (" - " + pro?.desc) : ""}</span>
                                            </p>
                                        </li>)}
                                    </ul></li>)}
                            </ul>
                        </div>
                        <div className="card">
                            <p><i className="fas fa-graduation-cap stroke-transparent"></i>&nbsp;&nbsp;&nbsp;Education</p>
                            <ul>
                                {response?.educational_details?.map((item) =>
                                    <li><p className="tags">{item?.university || item?.otherUniversity}<br /><span>{item?.course || item?.otherCourse}, {item?.degree || item?.otherDegree} | <span>{item?.completion_year}</span></span></p></li>
                                )}

                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default HTML1