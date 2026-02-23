import React, { useEffect, useRef, useState } from 'react'
import './index.scss';
import { ButtonComponent } from '../../../../components';
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useSelector } from 'react-redux';
import { postPersonalInfo } from '../../../../services/slices/personalInfoSlice';
import { useDispatch } from 'react-redux';
import moment from 'moment';

const ResumeTemplate7 = () => {
    const canvasRef = useRef(null);
    const dispatch = useDispatch();
    const { candidateProfileData } = useSelector((state) => state.auth);
    const { response } = useSelector((state) => state?.personalInfo?.data);
    const [firstName, setFirstName] = useState()
    const [lastName, setLastName] = useState()
    const [email, setEmail] = useState()
    const [phone, setPhone] = useState()
    const [profilePhoto, setProfilePhoto] = useState()
    const [zipCode, setZipCode] = useState()
    const [city, setCity] = useState()
    const [country, setCountry] = useState()
    const [professionSummary, setProfessionlSummary] = useState()
    const [technicalSkill, setTechnicalSkill] = useState(response?.technical_skills?.skill?.map((item) => item['name']) || "")
    const [softSkills, setSoftSkill] = useState(response?.softskills?.softskills?.split(","))
    const [experienceDetails, setExperienceDetails] = useState([])
    const [educationDetails, setEducationDetails] = useState([])
    const [awards, setAwards] = useState([])
    const [externalLink, setExternalLink] = useState([])
    useEffect(() => {
        if (response?.personal_details?.first_name) {
            setProfessionlSummary("PHP & JavaScript developer + DevOps Enthusiast with a decade of success leading teams in delivering appropriate technology solutions for desktop and mobile products. Comprehensive knowledge of enterprise architecture, agile methodologies, remote work, cloud services, and web-based applications.")
            setFirstName(response?.personal_details?.first_name)
            setLastName(response?.personal_details?.last_name)
            setEmail(response?.personal_details?.email)
            setProfilePhoto(response?.personal_details?.profile_photo)
            setEmail(response?.personal_details?.email)
            setPhone(response?.personal_details?.phone)
            setZipCode(response?.personal_details?.address?.zip_code)
            setCity(response?.personal_details?.address?.city)
            setCountry(response?.personal_details?.address?.country)
        }
    }, [response?.personal_details])
    useEffect(() => {
        if (response?.experience_details?.work_details?.length > 0) {
            let a = [];
            response?.experience_details?.work_details?.map((item) => {
                let b = [];
                item?.projects?.map((pro) => {
                    b.push({ title: pro?.title, summary: pro?.summary })
                })
                a.push({ company_name: item?.company_name, designation: item?.designation, zip_code: item?.zip_code, city: item?.city, country: item?.country, start_date: item?.start_date ? moment(String(item?.start_date)).format("MMM YYYY") : '', end_date: item?.is_current_company === 1 ? (' - Current') : (item?.end_date ? (" - " + moment(String(item?.end_date)).format("MMM YYYY")) : ""), projects: b })
            })
            setExperienceDetails(a);
        }
    }, [response?.experience_details?.work_details])

    useEffect(() => {
        if (response?.educational_details?.length > 0) {
            let a = [];
            response?.educational_details?.map((item) => {
                a.push({ degree: item?.degree === 'Other Degree' ? item?.otherDegree : item?.degree, course: item?.course === 'Other Course' ? item?.otherCourse : item?.course, university: item?.university === 'Other University' ? item?.otherUniversity : item?.university, college: item?.college === 'Other College' ? item?.otherCollege : item?.college, completion_year: item?.completion_year, country: item?.country })
            })
            setEducationDetails(a);
        }
    }, [response?.educational_details])

    useEffect(() => {
        if (response?.achievements?.awards?.length > 6) {
            let a = [];
            JSON.parse(response?.achievements?.awards)?.map((item) => {
                a.push({ award_name: item?.award_name, received_on: item?.received_on, zip_code: item?.zip_code, city: item?.city, country: item?.country })
            })
            setAwards(a);
        }
    }, [response?.achievements])

    useEffect(() => {
        if (response?.external_links?.length > 0) {
            let a = [];
            response?.external_links?.map((item) => {
                a.push({ link: item?.link, type: item?.type })
            })
            setExternalLink(a);
        }
    }, [response?.external_links])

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
            <div className='resume-template7' ref={canvasRef}>
                <div className="container">
                    <div className="header">
                        <h1>Vanshika Pandey</h1>
                        <p>Software Development Engineer</p>
                        <p>Pune, India | +1-555-555-5555 | reachoutvanshika@gmail.com</p>
                    </div>
                    <div className="section">
                        <h2>Summary</h2>
                        <p>Software Development Engineer with 1+ years of experience in full-stack development. Proficient in Java, Python, and modern frameworks like React, Angular, and Vue. Successfully led high-impact AI/ML projects, increasing revenue and system efficiency.</p>
                    </div>
                    <div className="section">
                        <h2>Work Experience</h2>
                        <p className="job-title">Graduate Engineer Trainee - Company Name 1 <span className="job-period">June 2022 – Present</span></p>
                        <ul>
                            <li>Led the development of modular, high-performing web applications.</li>
                            <li>Optimized database queries with SQL procedures and indexing.</li>
                            <li>Spearheaded team expansion, hiring, and mentoring full-stack developers.</li>
                            <li>Integrated advanced monitoring tools, enhancing system uptime.</li>
                        </ul>
                        <p className="job-title">Software Development Intern - Company 2 <span className="job-period">Nov 2021 – Sept 2021</span></p>
                        <ul>
                            <li>Engineered and deployed web solutions for over 15 clients.</li>
                            <li>Implemented robust scheduling in SQL Server.</li>
                            <li>Increased client revenue by 30% with impactful features.</li>
                            <li>Designed scalable APIs and microservices.</li>
                        </ul>
                    </div>
                    <div className="section">
                        <h2>Education</h2>
                        <p>MIT ADT University - Bachelor of Technology in Information Technology (2008 – 2009)</p>
                    </div>
                    <div className="section skills">
                        <h2>Skills</h2>
                        <ul>
                            <li>JavaScript (React, Angular)</li>
                            <li>HTML, CSS, TypeScript, Bootstrap</li>
                            <li>Python (Flask, Django)</li>
                            <li>Node.js, Express.js</li>
                            <li>MySQL, MongoDB, Redis, PostgreSQL</li>
                            <li>AI/ML: NumPy, SciPy, Scikit-learn, TensorFlow</li>
                            <li>Agile/Scrum</li>
                        </ul>
                    </div>
                    <div className="section">
                        <h2>Achievements</h2>
                        <ul>
                            <li>Boosted client engagement and revenue by 2x through optimized React-based UI.</li>
                            <li>Open Source Contributions: Developed a React-based dashboard for network security.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default ResumeTemplate7