import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, CardBody, CardTitle, CardText, Button } from 'reactstrap';
import { FaBrain, FaMicrochip, FaNetworkWired } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getCEPDataAPI } from '../../services/slices/cepSlice';

export default function CourseCards() {
    const [hoveredCard, setHoveredCard] = useState(null);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { getCEPData, loading } = useSelector((state) => state.cep)
    const [mainData, setMainData] = useState([]);


    useEffect(() => {
        dispatch(getCEPDataAPI());
    }, [])

    const onClickCard = (item) => {
        navigate(`/explore-extend/plan/${item?.id}`);
    }

    useEffect(() => {
        if (getCEPData?.length > 0) {
            let a = [];
            getCEPData?.map((item, index) => {
                if (item?.plan_name === "PAHSUS Credit Plan") {
                    item?.description?.cta_section?.course_fee && a.push(item)
                }
            })

            setMainData(a);
        }
    }, [getCEPData])

    const courses = [
        {
            id: "generative_ai",
            title: "Generative AI",
            subtitle: "Intermediate Certification Course",
            description: "The Generative AI Foundations course offers a comprehensive introduction to the rapidly evolving field of generative artificial intelligence. Designed for learners aiming to build a strong foundational understanding, this course covers key concepts such as neural networks, large language models (LLMs) like GPT and BERT, generative models including GANs and VAEs",
            icon: FaBrain,
            gradient: "linear-gradient(170deg, #3e5aff 0%, #3e5aff 100%)",
            bgColor: "#eff6ff",
            borderColor: "#bfdbfe",
            btnColor: "primary"
        },
        {
            id: "machine_learning",
            title: "Machine Learning",
            subtitle: "Intermediate Certification Course",
            description: "The Machine Learning Foundations course is designed to equip learners with a strong conceptual and practical understanding of core machine learning techniques. Starting with an overview of AI and ML types—including supervised, unsupervised, and reinforcement learning—the course delves into essential topics such as data preprocessing, feature engineering, model training, evaluation, and optimization.",
            icon: FaMicrochip,
            gradient: "linear-gradient(170deg, #3e5aff 0%, #3e5aff 100%)",
            bgColor: "#eff6ff",
            borderColor: "#bfdbfe",
            btnColor: "primary"
        },
        {
            id: "deep_learning",
            title: "Deep Learning",
            subtitle: "Intermediate Certification Course",
            description: "The Deep Learning Foundations course offers an in-depth exploration of modern neural network architectures and deep learning techniques. It begins with the fundamentals of AI and the importance of neural networks, followed by essential mathematical foundations including linear algebra, probability, and optimization methods.",
            icon: FaNetworkWired,
            gradient: "linear-gradient(170deg, #3e5aff 0%, #3e5aff 100%)",
            bgColor: "#eff6ff",
            borderColor: "#bfdbfe",
            btnColor: "primary"
        }
    ];

    const containerStyle = {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        padding: '3rem 1rem'
    };

    const headerStyle = {
        textAlign: 'center',
        marginBottom: '3rem'
    };

    const titleStyle = {
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: '#1e293b',
        marginBottom: '0.75rem'
    };

    const subtitleStyle = {
        color: '#64748b',
        fontSize: '1.125rem'
    };

    const getCardStyle = (course, isHovered) => ({
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: course.bgColor,
        border: `2px solid ${course.borderColor}`,
        borderRadius: '1rem',
        overflow: 'hidden',
        boxShadow: isHovered ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)' : '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        transition: 'all 0.5s ease',
        transform: isHovered ? 'translateY(-1rem)' : 'translateY(0)',
        cursor: 'pointer',
        position: 'relative'
    });

    const gradientBarStyle = (course, isHovered) => ({
        background: course.gradient,
        height: isHovered ? '1rem' : '0.5rem',
        transition: 'all 0.5s ease'
    });
    const iconWrapperStyle = (course, isHovered) => ({
        display: 'inline-flex',
        padding: '1rem',
        borderRadius: '0.75rem',
        background: course.gradient,
        marginBottom: '1rem',
        transition: 'all 0.5s ease',
        transform: isHovered ? 'scale(1.1) rotate(6deg)' : 'scale(1) rotate(0deg)'
    });

    const cardTitleStyle = {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: '#1e293b',
        marginBottom: '0.25rem'
    };

    const cardSubtitleStyle = {
        fontSize: '0.875rem',
        fontWeight: '600',
        color: '#64748b',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        marginBottom: '1rem'
    };

    const descriptionStyle = (isHovered) => ({
        color: isHovered ? '#334155' : '#475569',
        lineHeight: '1.75',
        transition: 'color 0.3s ease'
    });

    const buttonStyle = (course, isHovered) => ({
        width: '100%',
        marginTop: '1.5rem',
        padding: '0.75rem 1.5rem',
        borderRadius: '0.75rem',
        fontWeight: '600',
        background: course.gradient,
        border: 'none',
        transition: 'all 0.3s ease',
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        boxShadow: isHovered ? '0 10px 15px -3px rgba(0, 0, 0, 0.3)' : 'none'
    });

    const overlayStyle = (course, isHovered) => ({
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: course.gradient,
        opacity: isHovered ? 0.05 : 0,
        transition: 'opacity 0.5s ease',
        pointerEvents: 'none'
    });

    const particleStyle = (position, delay = 0) => ({
        position: 'absolute',
        ...position,
        width: position.width || '1rem',
        height: position.height || '1rem',
        background: position.gradient,
        borderRadius: '50%',
        animation: `ping 1s cubic-bezier(0, 0, 0.2, 1) infinite`,
        animationDelay: `${delay}ms`
    });

    return (
        <>
            <style>{`
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
      `}</style>

            <div style={containerStyle}>
                <Container>
                    <div style={headerStyle}>
                        <h1 style={titleStyle}>Our Latest Offering</h1>
                        <h5 className='fw-bold mt-2'>{"Punyashlok Ahilyadevi Holkar Solapur University, Solapur - Skill Development Centre"}</h5>
                        <div className='d-flex justify-content-center align-items-center mt-4'>
                            <img className='rounded rounded-1' src={"https://s3mcnfiles.s3.ap-south-1.amazonaws.com/logo/pasus_logo.png"} height={150} />
                        </div>
                    </div>

                    <Row className='match-height h-100'>
                        {courses.map((course) => {
                            const Icon = course.icon;
                            const isHovered = hoveredCard === course.id;

                            return (
                                <Col key={course.id} xs={12} md={6} lg={4} className="mt-4" style={{ display: 'flex' }}>
                                    <div
                                        className='h-100'
                                        onMouseEnter={() => setHoveredCard(course.id)}
                                        onMouseLeave={() => setHoveredCard(null)}
                                        style={{ position: 'relative', width: '100%', display: 'flex' }}
                                    >
                                        <Card style={getCardStyle(course, isHovered)}>
                                            <div style={gradientBarStyle(course, isHovered)}></div>

                                            <CardBody className='d-flex flex-column justify-content-between'>
                                                <div className='d-flex flex-column'>
                                                    <div>
                                                        <div style={iconWrapperStyle(course, isHovered)}>
                                                            <Icon size={32} color="white" />
                                                        </div>

                                                    </div>

                                                    <CardTitle tag="h3" style={cardTitleStyle}>
                                                        {course.title}
                                                    </CardTitle>

                                                    <div style={cardSubtitleStyle}>
                                                        {course.subtitle}
                                                    </div>

                                                    <CardText style={descriptionStyle(isHovered)}>
                                                        {course.description}
                                                    </CardText>

                                                </div>

                                                <Button onClick={() => onClickCard(course)} style={buttonStyle(course, isHovered)}>
                                                    View Details
                                                </Button>
                                            </CardBody>

                                            <div style={overlayStyle(course, isHovered)}></div>
                                        </Card>

                                        {isHovered && (
                                            <>
                                                <div style={particleStyle({
                                                    top: '-0.5rem',
                                                    right: '-0.5rem',
                                                    gradient: 'linear-gradient(135deg, #c084fc 0%, #ec4899 100%)'
                                                })}></div>
                                                <div style={particleStyle({
                                                    bottom: '-0.5rem',
                                                    left: '-0.5rem',
                                                    width: '0.75rem',
                                                    height: '0.75rem',
                                                    gradient: 'linear-gradient(135deg, #60a5fa 0%, #06b6d4 100%)'
                                                }, 75)}></div>
                                            </>
                                        )}
                                    </div>
                                </Col>
                            );
                        })}
                    </Row>
                </Container>
            </div>
        </>
    );
}