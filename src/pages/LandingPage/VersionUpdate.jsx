import React, { useState } from 'react';
import dateImage from "../../assets/images/survey/date-and-time@3x.png";
import ReactReadMoreReadLess from "react-read-more-read-less";
import { Nav, NavItem, NavLink, Table } from 'reactstrap';


const VersionUpdate = () => {
    const [mianData, setMainData] = useState([
        {
            "topic": "2 Features, 2 Bugs, 1 Improvement",
            "active_tab": 0,
            "tabs": [{
                name: "Features", active: 0, data: [
                    { "title": "Title1", "description": ["Enables users to create realistic AI avatar videos with voiceovers directly from the platform. The integration handles session creation, streaming token management, and avatar rendering efficiently.", "Facilitates payment workflows, allowing users to complete transactions using various payment methods including UPI, credit/debit cards, and net banking. The integration ensures secure transaction handling and provides real-time status updates for each payment."] },
                    { "title": "Title2", "description": ["Facilitates payment workflows, allowing users to complete transactions using various payment methods including UPI, credit/debit cards, and net banking. The integration ensures secure transaction handling and provides real-time status updates for each payment.", "Enables users to create realistic AI avatar videos with voiceovers directly from the platform. The integration handles session creation, streaming token management, and avatar rendering efficiently."] }
                ]
            }, {
                name: "Bugs", active: 1, data: [
                    { "title": "Title1", "description": ["Enables users to create realistic AI avatar videos with voiceovers directly from the platform. The integration handles session creation, streaming token management, and avatar rendering efficiently."] },
                    { "title": "Title2", "description": ["Facilitates payment workflows, allowing users to complete transactions using various payment methods including UPI, credit/debit cards, and net banking. The integration ensures secure transaction handling and provides real-time status updates for each payment."] }
                ]
            }, {
                name: "Improvements", active: 2, data: [
                    { "title": "Title1", "description": ["Enables users to create realistic AI avatar videos with voiceovers directly from the platform. The integration handles session creation, streaming token management, and avatar rendering efficiently."] },
                    { "title": "Title2", "description": ["Facilitates payment workflows, allowing users to complete transactions using various payment methods including UPI, credit/debit cards, and net banking. The integration ensures secure transaction handling and provides real-time status updates for each payment."] }
                ]
            }],
            "description": ["Enables users to create realistic AI avatar videos with voiceovers directly from the platform. The integration handles session creation, streaming token management, and avatar rendering efficiently."],
            "date": "05-06-2025",
            "version": "1.0.0"
        },
        {
            "topic": "2 Features, 2 Bugs, 2 Improvements",
            "active_tab": 0,
            "tabs": [{
                name: "Features", active: 0, data: [
                    { "title": "Title1", "description": ["Enables users to create realistic AI avatar videos with voiceovers directly from the platform. The integration handles session creation, streaming token management, and avatar rendering efficiently.", "Facilitates payment workflows, allowing users to complete transactions using various payment methods including UPI, credit/debit cards, and net banking. The integration ensures secure transaction handling and provides real-time status updates for each payment."] },
                    { "title": "Title2", "description": ["Facilitates payment workflows, allowing users to complete transactions using various payment methods including UPI, credit/debit cards, and net banking. The integration ensures secure transaction handling and provides real-time status updates for each payment.", "Enables users to create realistic AI avatar videos with voiceovers directly from the platform. The integration handles session creation, streaming token management, and avatar rendering efficiently."] }
                ]
            }, {
                name: "Bugs", active: 1, data: [
                    { "title": "Title1", "description": ["Enables users to create realistic AI avatar videos with voiceovers directly from the platform. The integration handles session creation, streaming token management, and avatar rendering efficiently."] },
                    { "title": "Title2", "description": ["Facilitates payment workflows, allowing users to complete transactions using various payment methods including UPI, credit/debit cards, and net banking. The integration ensures secure transaction handling and provides real-time status updates for each payment."] }
                ]
            }, {
                name: "Improvements", active: 2, data: [
                    { "title": "Title1", "description": ["Enables users to create realistic AI avatar videos with voiceovers directly from the platform. The integration handles session creation, streaming token management, and avatar rendering efficiently."] },
                    { "title": "Title2", "description": ["Facilitates payment workflows, allowing users to complete transactions using various payment methods including UPI, credit/debit cards, and net banking. The integration ensures secure transaction handling and provides real-time status updates for each payment."] }
                ]
            }],
            "description": ["Facilitates payment workflows, allowing users to complete transactions using various payment methods including UPI, credit/debit cards, and net banking. The integration ensures secure transaction handling and provides real-time status updates for each payment."],
            "date": "06-06-2025",
            "version": "1.0.1"
        }
    ])

    const setActiveTab = (name, index) => {
        let a = [...mianData]
        a[index].active_tab = name;
        setMainData(a)
    }
    return (
        <div className='p-5'>
            <h3>Version Updates</h3>
            {mianData?.map((item, index) => <>
                <div className="project-detail-item-container mt-3">
                    <div className="project-detail-item-top-container">
                        <div className="w-100 project-detail-header-container">
                            <div className="w-100 d-flex justify-content-between">
                                <h1 className="header-3 project-detail-header-text" id={`title`}>
                                    {item.topic}
                                </h1>
                                {<span className="me-1 skill-tag">{item?.version}</span>}
                            </div>
                        </div>
                    </div>

                    <div className="d-flex flex-column mt-2">
                        {(item.date && <div id={`date`} className="project-detail-date-container">
                            <img src={dateImage} alt="date" className="project-detail-date-image" />
                            <h1 id={`h1_date`} className="text-2 project-detail-date-text">{`${item.date || "-"}`}</h1>
                        </div>)}

                        {item?.tabs?.length > 0 && <>
                            <Nav tabs className="mb-4 mt-3">
                                {item?.tabs?.map((navTab, iN) => <>
                                    <NavItem>
                                        <NavLink
                                            className={item?.active_tab === navTab?.active ? 'active' : ''}
                                            onClick={() => { setActiveTab(navTab?.active, index) }}
                                            style={{
                                                cursor: 'pointer',
                                                color: item?.active_tab === navTab?.active ? '#4338ca' : '#4b5563',
                                                backgroundColor: item?.active_tab === navTab?.active ? '#e0e7ff' : 'transparent'
                                            }}
                                        >
                                            {navTab?.name}
                                        </NavLink>
                                    </NavItem>
                                </>)}
                            </Nav>
                            {item?.tabs?.map((navTab, iN) => <>
                                {navTab?.active === item?.active_tab && <div className="border rounded p-2">
                                    {
                                        navTab?.data?.map((activity, actIn) => (
                                            <>
                                                {actIn !== 0 && <hr />}
                                                <h1 className={`header-4 project-detail-date-text ${actIn !== 0 ? 'mt-3' : ''}`}>{activity?.title}</h1>
                                                {activity.description?.map((descItem, index9) => <>
                                                    <div className='mt-3 d-flex gap-2'>
                                                        <h1 className="text-3 project-detail-date-text">{index9 + 1}.</h1>
                                                        <h1 id={`h1_description`} className="text-3 project-detail-date-text">
                                                            <ReactReadMoreReadLess
                                                                charLimit={200}
                                                                readMoreClassName="text-primary"
                                                                readLessClassName="text-primary"
                                                                readMoreText={"Read more"}
                                                                readLessText={"Read less"}
                                                            >
                                                                {`${descItem ? descItem : "-"}`}
                                                            </ReactReadMoreReadLess>
                                                        </h1>
                                                    </div>

                                                </>)}
                                            </>
                                        ))
                                    }

                                </div>}

                            </>)}
                        </>}


                    </div>


                </div>
            </>)}</div>
    )
}

export default VersionUpdate