import React, { useEffect, useRef } from 'react'
import './index.scss';
import { ButtonComponent } from '../../../../components';
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useSelector } from 'react-redux';
import { postPersonalInfo } from '../../../../services/slices/personalInfoSlice';
import { useDispatch } from 'react-redux';
import moment from 'moment';

const HTML2 = () => {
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
            <div className='resume-template2' ref={canvasRef}>
                <div className="resume-wrapper">
                    <section className="profile section-padding">
                        <div className="container">

                            <div className="name-wrapper">
                                <h1>{response?.personal_details?.first_name}<br />{response?.personal_details?.last_name}</h1>
                            </div>
                            <div className="clearfix"></div>
                            <div className="contact-info clearfix">
                                <ul className="list-titles">
                                    <li>Call</li>
                                    <li>Mail</li>
                                    <li>Home</li>
                                </ul>
                                <ul className="list-content ">
                                    <li>{candidateProfileData?.mobile}</li>
                                    <li>{response?.personal_details?.email}</li>
                                    <li>{response?.personal_details?.address?.city}, {response?.personal_details?.address?.country}</li>
                                </ul>
                            </div>
                            {response?.external_links?.length > 0 && <div className="contact-info clearfix">
                                <div className="contact-social clearfix">
                                    <ul className="list-titles">
                                        {response?.external_links?.map((item) => <>
                                            <li>{item?.type}</li>
                                        </>)}
                                    </ul>
                                    <ul className="list-content">
                                        {response?.external_links?.map((item) => <>
                                            <li><a href="">{item?.link}</a></li>
                                        </>)}
                                    </ul>
                                </div>

                            </div>}



                        </div>
                    </section>

                    <section className="experience section-padding">
                        <div className="container">
                            {response?.experience_details?.work_details?.length > 0 && <>
                                <h3 className="experience-title">Experience</h3>
                                <div className="experience-wrapper">
                                    {response?.experience_details?.work_details?.map((item) => <>
                                        <div className="company-wrapper clearfix">
                                            <div className="experience-title">{item?.company_name}</div>
                                            <div className="time">{item?.start_date ? moment(String(item?.start_date)).format("MMM YYYY") : ''} {item?.is_current_company === 1 ? (' - Current') : (item?.end_date ? (" - " + moment(String(item?.end_date)).format("MMM YYYY")) : "")}</div>
                                        </div>

                                        <div className="job-wrapper clearfix">
                                            <div className="experience-title">{item?.designation}</div>
                                            <div className="company-description">
                                                {item?.projects?.map((pro) => <>
                                                    <p>{pro?.title}</p>
                                                    <p>{pro?.desc}</p>

                                                </>)}
                                            </div>
                                        </div>
                                    </>)}
                                </div>
                            </>}
                            {response?.educational_details?.length > 0 && <>
                                <h3 className="experience-title">Education</h3>
                                <div className="experience-wrapper">
                                    {response?.educational_details?.map((item) => <>
                                        <div className="company-wrapper clearfix">
                                            <div className="experience-title"> {item?.degree === 'Other Degree' ? item?.otherDegree : item?.degree}</div>
                                            <div className="time">{item?.completion_year}</div>
                                            <div className="time">{item?.country}</div>
                                        </div>

                                        <div className="job-wrapper clearfix">
                                            <div className="experience-title">{item?.course === 'Other Course' ? item?.otherCourse : item?.course}</div>
                                            <div className="company-description">
                                                <p>{item?.college === 'Other College' ? item?.otherCollege : item?.college}</p>
                                            </div>
                                            <div className="company-description">
                                                <p>{item?.university === 'Other University' ? item?.otherUniversity : item?.university}</p>
                                            </div>
                                        </div>
                                    </>)}
                                </div>
                            </>}
                            {response?.achievements?.awards?.length > 6 > 0 && <>
                                <h3 className="experience-title">Certificates</h3>
                                <div className="experience-wrapper">
                                    {JSON.parse(response?.achievements?.awards)?.map((item) => <>
                                        <div className="company-wrapper clearfix">
                                            <div className="experience-title"> {moment(item?.received_on).format("MMM YYYY")}</div>
                                        </div>

                                        <div className="job-wrapper clearfix">
                                            <div className="experience-title">{item?.award_name}</div>
                                            <div className="company-description">
                                                <p>{item?.city}, {item?.country}</p>
                                            </div>
                                        </div>
                                    </>)}
                                </div>
                            </>}
                            {response?.technical_skills?.skill?.length > 0 && <>
                                <div className="section-wrapper clearfix">
                                    <h3 className="section-title">Technical Skills</h3>
                                    <ul>
                                        {response?.technical_skills?.skill?.map((item) => <>
                                            <li className="skill-percentage">{item?.name}</li>
                                        </>)}
                                        {response?.technical_skills?.user_skills?.map((item) => <>
                                            <li className="skill-percentage">{item?.name}</li>
                                        </>)}
                                    </ul>
                                </div>
                            </>}
                            {response?.softskills?.softskills?.length > 0 && <>
                                <div className="section-wrapper clearfix">
                                    <h3 className="section-title">Soft Skills</h3>
                                    <ul>
                                        {response?.softskills?.softskills?.split(",")?.map((skill, i) => {
                                            return (
                                                <>
                                                    <li className="skill-percentage">{skill}</li>
                                                </>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </>}


                            {/* <div className="section-wrapper clearfix">
                                <h3 className="section-title">Hobbies</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a elit facilisis, adipiscing leo in, dignissim magna.</p>

                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a elit facilisis, adipiscing leo in, dignissim magna.</p>
                            </div> */}

                        </div>
                    </section>

                    <div className="clearfix"></div>
                </div>
            </div>
        </div>

    )
}

export default HTML2