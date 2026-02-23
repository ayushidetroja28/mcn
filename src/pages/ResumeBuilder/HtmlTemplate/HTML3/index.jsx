import React, { useEffect, useRef } from 'react'
import './index.scss';
import { ButtonComponent } from '../../../../components';
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useSelector } from 'react-redux';
import { postPersonalInfo } from '../../../../services/slices/personalInfoSlice';
import { useDispatch } from 'react-redux';
import moment from 'moment';

const HTML3 = () => {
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
            <div className='resume-template3' ref={canvasRef}>
                <div className="container">
                    <div className="leftPanel">
                        <div className="details">
                            <div className="item bottomLineSeparator">
                                <h2>
                                    CONTACT
                                </h2>
                                <div className="smallText">
                                    <p>
                                        (+33) 777 777 77
                                    </p>
                                    <p>
                                        lorem@ipsum.com
                                    </p>
                                    <p>
                                        New York, USA
                                    </p>
                                    <p>

                                        in/loremipsum
                                    </p>
                                    <p className="lastParagrafNoMarginBottom">
                                        loremipsum
                                    </p>
                                </div>
                            </div>
                            <div className="item bottomLineSeparator">
                                <h2>
                                    SKILLS
                                </h2>
                                <div className="smallText">
                                    <div className="skill">
                                        <div>
                                            <span>Accounting</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>Word</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>Powerpoint</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>Accounting</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>Marketing</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>Photoshop</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>French</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>English</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>Management</span>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className="item bottomLineSeparator">
                                <h2>
                                    SOFT SKILLS
                                </h2>
                                <div className="smallText">
                                    <div className="skill">
                                        <div>
                                            <span>Communication</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>Management</span>
                                        </div>
                                    </div>

                                    <div className="skill">
                                        <div>
                                            <span>Conflit Resolve</span>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                    <div className="rightPanel">
                        <div>
                            <h1>
                                Jhon Doe
                            </h1>
                            <div className="smallText">
                                <h3>
                                    Software Engineer 2
                                </h3>
                            </div>
                        </div>
                        <div>
                            <h2>
                                About me
                            </h2>
                            <div className="smallText">
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris venenatis, justo sed feugiat pulvinar., quam ipsum tincidunt enim, ac gravida est metus sit amet neque. Curabitur ut arcu ut nunc finibus accumsan id id elit.
                                </p>
                                <p>
                                    Vivamus non magna quis neque viverra finibus quis a tortor.
                                </p>
                            </div>
                        </div>
                        <div className="workExperience">
                            <h2>
                                Work experience
                            </h2>
                            <ul>
                                <li>
                                    <div className="jobPosition">
                                        <span className="bolded">
                                            Accountant
                                        </span>
                                        <span>
                                            Jun 2014 - Sept 2015
                                        </span>
                                    </div>
                                    <div className="projectName bolded">
                                        <span>
                                            Accounting project name | Company name
                                        </span>
                                    </div>
                                    <div className="smallText">
                                        <p>
                                            Quisque rutrum mollis ornare. In pharetra diam libero, non interdum dui imperdiet quis. Quisque aliquam sapien in libero finibus sodales. Mauris id commodo metus. In in laoreet dolor.
                                        </p>
                                        <ul>
                                            <li>
                                                Integer commodo ullamcorper mauris, id condimentum lorem elementum sed. Etiam rutrum eu elit ut hendrerit. Vestibulum congue sem ac auctor semper. Aenean quis imperdiet magna. Sed eget ullamcorper enim. Vestibulum consequat turpis eu neque efficitur blandit sed sit amet neque. Curabitur congue semper erat nec blandit.
                                            </li>
                                        </ul>
                                        <p>
                                            <span className="bolded">Skills: </span>Accounting, Word, Powerpoint
                                        </p>
                                    </div>
                                </li>


                                <li>
                                    <div className="jobPosition">
                                        <span className="bolded">
                                            Digital Marketing Expert
                                        </span>
                                        <span>
                                            Nov 2020 - Sept 2021
                                        </span>
                                    </div>
                                    <div className="projectName bolded">
                                        <span>
                                            Project name | Company name
                                        </span>
                                    </div>
                                    <div className="smallText">
                                        <p>
                                            Morbi rhoncus, tortor vel luctus tincidunt, sapien lacus vehicula augue, vitae ultrices eros diam eget mauris. Aliquam dictum nulla vel augue tristique bibendum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
                                        </p>
                                        <ul>
                                            <li>
                                                <p>
                                                    Phasellus ac accumsan ligula. Morbi quam massa, pellentesque nec nunc nec, consectetur gravida dolor. Mauris vulputate sagittis pellentesque. Donec luctus lorem luctus purus condimentum, id ultrices lacus aliquam.
                                                </p>
                                            </li>
                                            <li>
                                                <p>
                                                    Quisque et lorem sagittis lacus lobortis euismod non id mi. Nulla sed tincidunt libero, placerat imperdiet magna. Quisque lectus quam, viverra eu congue ut, congue vitae metus. Sed in varius sapien. Cras et elementum tellus.
                                                </p>
                                            </li>
                                        </ul>
                                        <p>
                                            <span className="bolded">Skills: </span> Writing, Photoshop
                                        </p>
                                    </div>
                                </li>

                                <li>
                                    <div className="jobPosition">
                                        <span className="bolded">
                                            Accountant
                                        </span>
                                        <span>
                                            Jun 2017 - May 2020
                                        </span>
                                    </div>
                                    <div className="projectName bolded">
                                        <span>
                                            Project name | Company name
                                        </span>
                                    </div>
                                    <div className="smallText">
                                        <p>
                                            Maecenas eget semper sapien. Sed convallis nunc egestas dui convallis dictum id nec metus. Donec vestibulum justo mauris, ac congue lacus tincidunt id. Vivamus rhoncus risus ac ex varius gravida. Donec eget ullamcorper ipsum.
                                        </p>

                                        <ul>
                                            <li>
                                                <p>
                                                    Maecenas auctor euismod felis vel semper. Nulla facilisi. Quisque quis odio dui. Morbi venenatis magna quis libero mollis facilisis. Ut semper, eros eu dictum efficitur, ligula felis aliquet ante, sed commodo odio nisi a augue.
                                                </p>
                                            </li>
                                            <li>
                                                <p>
                                                    Curabitur at interdum nunc, nec sodales nulla. Nulla facilisi. Nam egestas risus sed maximus feugiat. Sed semper arcu ac dui consectetur consectetur. Nulla dignissim nec turpis id rhoncus. In hac habitasse platea dictumst.
                                                </p>
                                            </li>
                                            <li>
                                                <p>
                                                    Nunc iaculis mauris nec viverra placerat. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Aliquam erat volutpat. Vivamus sed ex et magna volutpat sodales et sed odio.
                                                </p>
                                            </li>
                                        </ul>
                                        <p>
                                            <span className="bolded">Skills: </span>Management, French
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="workExperience">
                            <h2>
                                Education
                            </h2>
                            <ul>
                                <li>
                                    <div className="jobPosition">
                                        <span className="bolded">
                                            B.Tech
                                        </span>
                                        <span>
                                            Jun 2014 - Sept 2015
                                        </span>
                                    </div>
                                    <div className="projectName bolded">
                                        <span>
                                            Information Techknowledge
                                        </span>
                                    </div>


                                    <div className="smallText">
                                        <div className="jobPosition">
                                            <p className="bolded">
                                                Uka Tarsadiya University
                                            </p>
                                            <p>
                                                India
                                            </p>
                                        </div>
                                        <div className="projectName bolded">
                                            <p>
                                                CGPIT
                                            </p>
                                        </div>
                                    </div>
                                </li>

                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default HTML3