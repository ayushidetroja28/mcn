import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import ExploreFeatureLayout from '../../components/ExploreFeatureLayout/ExploreFeatureLayout'
import { removeSearchListData, searchListMainAPI } from '../../services/slices/searchSlice'
import AllPages from './AllPages'
import SearchCertificate from './SearchCertificate'
import SearchCertificateInfo from './SearchCertificateInfo'
import './SearchFeature.scss'
import { useSelector } from 'react-redux'

const ExploreFeature = () => {
    const [search, setSearch] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [currentPage, setCurrentPage] = useState(1);
    const [active, setActive] = useState(0);
    const { searchListMainFilterData } = useSelector((state) => state.search)
    const tenant_id = localStorage.getItem("tenant_id");
    useEffect(() => {
        if (location.search) {
            setSearch(location.search?.replaceAll("?search=", "") || "")
        }
        dispatch(removeSearchListData()).then(() => {
            callSearchAPI({ page: 1, count: 12 })
            // setSearch("");
        })
    }, [location.pathname])

    useEffect(() => {
        if (searchListMainFilterData !== null) {
            dispatch(removeSearchListData()).then(() => {
                callSearchAPI({ page: 1, count: 12 })
            })
        }
    }, [searchListMainFilterData])

    const callSearchAPI = ({ page, count, from_search }) => {
        if (!location.pathname.includes('certification')) {
            setCurrentPage(page);
            dispatch(searchListMainAPI(`${location.pathname.replaceAll("/explore/", "") || ""}?page=${page}&count=${count}&search=${from_search === true ? '' : (search ? search : location.search?.replaceAll("?search=", "") || "")}${searchListMainFilterData ? searchListMainFilterData : ''}`)).then((res) => {
                if (res?.status === 200) {

                    if (res?.data?.resource_type === "trainings") {
                        navigate("/explore/trainings");
                        setActive(0);
                    } if (res?.data?.resource_type === "tests" || res?.data?.resource_type === "test") {
                        navigate("/explore/tests");
                        setActive(1);
                    } if (res?.data?.resource_type === "projects") {
                        navigate("/explore/projects")
                        setActive(2);
                    } if (res?.data?.resource_type === "assignments") {
                        navigate("/explore/assignments")
                        setActive(3);
                    }
                    if (tenant_id !== 'COMMAHBS') {
                        if (res?.data?.resource_type === "interviewer") {
                            navigate("/explore/interviewer")
                            setActive(4);
                        } if (res?.data?.resource_type === "mentor") {
                            navigate("/explore/mentor")
                            setActive(5);
                        } if (res?.data?.resource_type === "coach") {
                            navigate("/explore/coach")
                            setActive(6);
                        }
                    }
                    if (res?.data?.resource_type === "videos") {
                        navigate("/explore/videos")
                        setActive(7);
                    } if (res?.data?.resource_type === "short_course") {
                        navigate("/explore/short_course")
                        setActive(8);
                    }
                }
            })
        }
    }

    return (
        <Routes>
            <Route element={<ExploreFeatureLayout setSearch={setSearch} search={search} callSearchAPI={callSearchAPI} />}>
                <Route path='/*' index element={<AllPages setSearch={setSearch} search={search} setCurrentPage={setCurrentPage} currentPage={currentPage} setActive={setActive} active={active} callSearchAPI={callSearchAPI} />} />

                <Route path="/certification" element={<SearchCertificate />} />
                <Route path="/certification/:id" element={<SearchCertificateInfo />} />
            </Route>
        </Routes>
    )
}

export default ExploreFeature