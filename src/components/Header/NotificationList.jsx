import React, { useEffect, useState } from 'react'
import * as gen from "./generated";
import { useDispatch } from 'react-redux';
import { notificationListAPI, updateNotificationListAPI } from '../../services/slices/authSlice';
import { useSelector } from 'react-redux';
import { NavDropdown } from 'react-bootstrap';
import notification from "../../assets/images/icons/notification.png";
import { getCEPActions } from '../../services/slices/cepSlice';
import { useNavigate } from 'react-router-dom';
import { Amplify } from 'aws-amplify';
import Loader from "../Loader";
import InfiniteScroll from 'react-infinite-scroll-component';

Amplify.configure(gen.config);

const NotificationList = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    let channel = `${localStorage.getItem("user_name")}-notifications`;
    const [notiCount, setNotiCount] = useState(0);

    const [page, setPage] = useState(1);
    const [apiData, setAPIData] = useState([]);

    const { notificationListData, loading, notificationPaginationData } = useSelector((state) => state.auth)

    useEffect(() => {
        if (notificationListData?.length > 0) {
            if (page === 1) {
                setAPIData([...notificationListData]);
            } else {
                setAPIData([...apiData, ...notificationListData]);
            }
        }
        // notificationListData?.length > 0 && setAPIData([...apiData, ...notificationListData]);
    }, [notificationListData]);

    const fetchMoreData = () => {
        dispatch(notificationListAPI({ page: page + 1, count: 20 }));
        setPage(page + 1);
    };

    useEffect(() => {
        dispatch(notificationListAPI({ page: page, count: 20 }));
    }, [])

    useEffect(() => {
        if (apiData?.length > 0) {
            let count = 0;
            apiData?.map((item) => {
                item?.read === 0 && count++;
            });
            setNotiCount(count);
        }
    }, [apiData]);

    useEffect(() => {
        //Subscribe via WebSockets
        const subscription = gen.subscribe(channel, ({ data }) => {
            setAPIData([]);
            dispatch(notificationListAPI({ page: 1, count: 20 }));
            setPage(1);
        }
        );
        return () => subscription.unsubscribe();
    }, [channel]);

    const notificationClick = (item, index) => {
        if (item?.link) {
            if (item?.link === "/cep_overview") {
                dispatch(getCEPActions()).then((response) => {
                    let status = response.data.response;
                    if (status.cep === "done") {
                        if (status.interview_instance_id && status.interview === "done") {
                            dispatch(updateNotificationListAPI(item?.id)).then((res) => {
                                if (res?.data?.statusCode === 200) {
                                    setAPIData([]);
                                    dispatch(notificationListAPI({ page: 1, count: 20 }));
                                    setPage(1);
                                    navigate(item?.link);
                                }
                            })
                        }
                    }
                });
            } else {
                dispatch(updateNotificationListAPI(item?.id)).then((res) => {
                    if (res?.data?.statusCode === 200) {
                        setAPIData([]);
                        dispatch(notificationListAPI({ page: 1, count: 20 }));
                        setPage(1);
                        navigate(item?.link);
                    }
                })
            }
        }
    };

    return (
        <div className="notification">
            {loading && <Loader />}
            <NavDropdown
                title={
                    <>
                        <div className="my-12 my-auto mx-3 position-relative">
                            <img id="header_notification" src={notification} height={22} alt="" />
                            {notiCount > 0 && (
                                <div
                                    className="position-absolute bg-danger rounded rounded-circle d-flex justify-content-center align-items-center"
                                    style={{
                                        width: "16px",
                                        height: "16px",
                                        top: "14px",
                                        left: "12px",
                                    }}
                                >
                                    <span id="header_notification_count" className="fs-10 p-0 m-0">
                                        {notiCount || 0}
                                    </span>
                                </div>
                            )}
                        </div>
                    </>
                }
                id="basic-nav-dropdown"
            >
                <div
                    id="scrollableDiv"
                    // style={{ height: "calc(100vh - 120px)", overflow: "auto" }}
                    style={{ height: "25vh", overflow: "auto" }}
                >
                    <InfiniteScroll
                        dataLength={apiData?.length || 50}
                        next={fetchMoreData}
                        hasMore={true}
                        loader={
                            <></>
                        }
                        scrollableTarget="scrollableDiv"
                    >

                        {(apiData || [])?.map((item, index) => (
                            <NavDropdown.Item
                                key={index}
                                href={"#"}
                                onClick={() => notificationClick(item, index)}
                                style={{
                                    color: "#000",
                                    backgroundColor: `${item?.read === 0 ? "#f0f8ff" : ""
                                        }`,
                                }}
                            >
                                {item?.notification}
                            </NavDropdown.Item>
                        ))}
                    </InfiniteScroll>
                </div>

            </NavDropdown>
        </div>
    )
}

export default NotificationList