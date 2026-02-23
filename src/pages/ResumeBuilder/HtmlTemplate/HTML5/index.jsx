import React, { useEffect, useRef } from 'react'
import './index.scss';
import { ButtonComponent } from '../../../../components';
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useSelector } from 'react-redux';
import { postPersonalInfo } from '../../../../services/slices/personalInfoSlice';
import { useDispatch } from 'react-redux';
import moment from 'moment';

const HTML5 = () => {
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
            <div className='resume-template5' ref={canvasRef}>
                <div className="wrapper clearfix">
                    <div className="left">

                        <div className="name-hero">

                            <div className="me-img"></div>

                            <div className="name-text">

                                <h1>Anthony <em>Adamski</em></h1>
                                <p>10 Iroquois St Boston, MA 02120</p>
                                <p>adamskianthony@gmail.com</p>
                                <p>(956) 500-5558</p>

                            </div>

                        </div>

                    </div>
                    <div className="right">

                        <div className="inner">
                            <section>
                                <h1>Employment</h1>
                                <p>Winter 2015 - Present <em>Grand Interactive, llc. | Mobile App Developer</em></p>
                                <p>Raised $78,000 in early stage funding, created initial design
                                    concepts, and oversaw initial development. Currently oversee and maintain all front end code and server functionality.</p>
                                <p>Spring 2012 - Winter 2015 | <em>PadMatcher Inc. | CTO, Co-Founder</em></p>
                                <p>Raised $78,000 in early stage funding, created initial design
                                    concepts, and oversaw initial development. Oversaw and maintained all front end code and server functionality.</p>
                                <p>Fall 2011 - Fall 2013 | <em>Penrose Realty llc. | Desinger & Assistant</em></p>
                                <p>Responsible for all technical areas. Maintain servers, computers, and provide in office technical support. Rebranded company from ground up including a fully responsive website. </p>
                            </section>
                            <section>
                                <h1>Technical Skills</h1>
                                <ul className="skill-set">
                                    <li>Mobile Development</li>
                                    <li>Xamarin</li>
                                    <li>CSS3</li>
                                    <li>Adobe Photoshop</li>
                                    <li>HTML5</li>
                                    <li>CSS3</li>
                                    <li>JQUERY</li>
                                    <li>UI Design</li>
                                    <li>Company Branding</li>
                                    <li>Responsive Web Design</li>
                                </ul>
                            </section>
                            <section>
                                <h1>References</h1>
                                <p>William Grand | <em>Grand Interactive, llc. | CEO</em></p>
                                <p>(617) 448-0910 | wgrand@grandinteractive.com</p>
                                <p>Eric Chauvin | <em>PadMatcher Inc. | CEO</em></p>
                                <p>(617) 448-0910 | eric@padmatcher.com</p>
                                <p>Chris Heller <em>Penrose Realty LLC. | Broker</em></p>
                                <p>(617) 794-4554 | chris@penroserealty.com</p>
                            </section>
                            <section>
                                <h1>Personal Interests</h1>
                                <ul className="skill-set">
                                    <li>Faith</li>
                                    <li>Biblical Studies</li>
                                    <li>Playing Guitar</li>
                                    <li>Song Writing</li>
                                    <li>Health & Nutrition</li>
                                    <li>Reading</li>
                                </ul>
                            </section>
                            <section>
                                <div className="handmade">
                                    <p>handmade by <em> Anthony Adamski</em></p>
                                </div>
                            </section>
                        </div>

                    </div>

                </div>
            </div>
        </div>

    )
}

export default HTML5