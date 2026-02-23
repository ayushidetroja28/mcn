import React, { useEffect, useState } from 'react';
import { NavDropdown } from 'react-bootstrap';
import * as Icon from "react-feather";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


const SearchList = ({ search, setSearch, callSearchAPI, getUserPaymentData }) => {

    const dataList = [{ type: 'trainings', in: 'In Training' }, { type: 'tests', in: 'In Test' }, { type: 'assignments', in: 'In Assignment' }, { type: 'projects', in: 'In Project' }]
    const navigate = useNavigate();
    const [internalSearch, setInternalSearch] = useState();

    const handleKeyDown = (e) => {
        console.log("------------in--sss----", e.key);
        if (e.key === " ") {
            // Prevent the default toggle behavior of spacebar
            e.preventDefault();
            e.stopPropagation();
        } else if (e.key === "Enter") {
            callSearchAPI();
            setSearch("");
            setInternalSearch("");
        }
    };


    const onClickNavItem = (type) => {
        // if (getUserPaymentData?.no_of_free_days !== 9999) {
        //     if (getUserPaymentData?.days_on_platform > getUserPaymentData?.no_of_free_days) {
        //         navigate("/profileview/personalInfo");
        //         toast.error("Please upgrade your plan!")
        //     } else {
        //         navigate(`/explore/${type}?search=${search}`);
        //         setSearch("");
        //         setInternalSearch("");
        //     }
        // } else {
        //     navigate(`/explore/${type}?search=${search}`);
        //     setSearch("");
        //     setInternalSearch("");
        // }
        navigate(`/explore/${type}?search=${search}`);
        setSearch("");
        setInternalSearch("");
    }
    return (
        <div className='main-search'>
            <NavDropdown
                show={!!internalSearch}
                title={
                    <>
                        <div className="table-search d-flex bg-white">
                            <Icon.Search className="ficon my-auto" size={16} />
                            <input
                                placeholder="Search for anything"
                                className="form-control"
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setInternalSearch(e.target.value);
                                }}
                                value={internalSearch}
                                onKeyDown={(e) => {
                                    // console.log("-------e.key-------", e.key);

                                    if (e.key === " ") {
                                        setSearch(e.target.value + " ")
                                        setInternalSearch(e.target.value + " ")
                                        e.preventDefault();
                                        e.stopPropagation();
                                    } else if (e.key === "Enter") {
                                        callSearchAPI();
                                        setSearch("");
                                        setInternalSearch("");
                                    }
                                }}
                            />

                        </div>
                    </>
                }
                id="basic-nav-dropdown"
                onKeyDown={handleKeyDown}
            >
                {internalSearch && <div
                    id="scrollableDiv"
                    style={{ height: "30vh", overflow: "auto" }}
                >
                    {(dataList || [])?.map((item, index) => (
                        <NavDropdown.Item
                            href={"#"}
                            onClick={() => {
                                onClickNavItem(item.type);
                            }}
                            style={{
                                color: "#000",
                                backgroundColor: `${item?.read === 0 ? "#f0f8ff" : ""
                                    }`,
                            }}
                        >
                            <div className='d-flex flex-column'>
                                <h6 className='header-5'>{search}</h6>
                                <span style={{ fontSize: "12px" }}>{item?.in}</span>
                            </div>
                            <hr className='m-0' />
                        </NavDropdown.Item>
                    ))}
                </div>}

            </NavDropdown>
        </div>

    )
}

export default SearchList