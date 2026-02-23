import 'rc-slider/assets/index.css';
import { useEffect, useState } from 'react';
import Accordion from "react-bootstrap/Accordion";
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { ButtonComponent } from '../../../components';
import { getAllSkillAPI } from '../../../services/slices/profileSlice';
import { searchListMainFilter } from '../../../services/slices/searchSlice';
import SearchFilterItem from './SearchFilterItem';
import './index.scss';


const SearchFilter = () => {
    const dispatch = useDispatch();

    const { getAllSkillData } = useSelector((state) => state?.profile);

    const levelList = [{ key: "Beginner", value: "Beginner" }, { key: "Intermediate", value: "Intermediate" }, { key: "Expert", value: "Expert" }];
    const [levelType, setLevelType] = useState([]);

    const durationList = [{ key: "0-1 hours", value: "0-1" }, { key: "1-5 hours", value: "1-5" }, { key: "5-10 hours", value: "5-10" }, { key: "10+ hours", value: ">10" }];
    const [durationType, setDurationType] = useState([]);

    const tokenList = [{ key: "0-10", value: "0-10" }, { key: "10-30", value: "10-30" }, { key: "30-50", value: "30-50" }, { key: "50+", value: ">50" }];
    const [tokenType, setTokenType] = useState([]);

    const [mainSkillList, setMainSkillList] = useState([]);
    const [mainSkillType, setMainSkiilType] = useState([]);
    const [filter, setFilter] = useState("");
    const location = useLocation();

    useEffect(() => {
        setMainSkiilType([]);
        setLevelType([]);
        setDurationType([]);
        setTokenType([]);
    }, [location.pathname])

    useEffect(() => {
        if (getAllSkillData?.length > 0) {
            let a = [];
            getAllSkillData?.map((item) => {
                a.push({ key: item?.name, value: item?.name })
            })
            setMainSkillList(a);
        }
    }, [getAllSkillData])

    const onChecked = (e, value, type) => {
        let a = type === 'level' ? [...levelType] : type === 'token_range' ? [...tokenType] : type === 'duration_range' ? [...durationType] : type === 'skills' ? [...mainSkillType] : [];
        if (e === true) {
            a.push(value)
        } else {
            a.splice(a.findIndex((data) => data === value), 1);
        }

        if (type === 'token_range') {
            setTokenType(a)
        } else {
            onClickSubmit(a, type);
        }
        if (type === 'duration_range') {
            setDurationType(a)
        } else {
            onClickSubmit(a, type);
        }
        if (type === 'level') {
            setLevelType(a)
        } else {
            onClickSubmit(a, type);
        }
        if (type === 'skills') {
            setMainSkiilType(a)
        } else {
            onClickSubmit(a, type);
        }
    }

    useEffect(() => {
        dispatch(getAllSkillAPI());
    }, [])

    const onClickSubmit = (array, type) => {
        let payload = {};
        if (type === "token_range") {
            // if (array?.length > 0) {
            // }
            payload.token_range = array;
            if (durationType?.length > 0) {
                payload.duration_range = durationType;
            }
            if (levelType?.length > 0) {
                payload.level = levelType;
            }
            if (mainSkillType?.length > 0) {
                payload.skills = mainSkillType;
            }
        }

        if (type === "duration_range") {
            // if (array?.length > 0) {
            // }
            payload.duration_range = array;
            if (tokenType?.length > 0) {
                payload.token_range = tokenType;
            }
            if (levelType?.length > 0) {
                payload.level = levelType;
            }
            if (mainSkillType?.length > 0) {
                payload.skills = mainSkillType;
            }
        }

        if (type === "level") {
            // if (array?.length > 0) {
            // }
            payload.level = array;
            if (tokenType?.length > 0) {
                payload.token_range = tokenType;
            }
            if (durationType?.length > 0) {
                payload.duration_range = durationType;
            }
            if (mainSkillType?.length > 0) {
                payload.skills = mainSkillType;
            }
        }

        if (type === "skills") {
            // if (array?.length > 0) {
            // }
            payload.skill = array;
            if (tokenType?.length > 0) {
                payload.token_range = tokenType;
            }
            if (durationType?.length > 0) {
                payload.duration_range = durationType;
            }
            if (levelType?.length > 0) {
                payload.level = levelType;
            }
        }

        const result = Object.keys(payload)
            .flatMap(key => payload[key].map(value => `&${key}=${String(value).toLowerCase()}`))
            .join('');

        console.log("-----result----", result);

        dispatch(searchListMainFilter(result));
    }

    useEffect(() => {
        if (location.pathname.replaceAll("/explore/", "") === "trainings") {
            setFilter("trainings");
        } else if (location.pathname.replaceAll("/explore/", "") === "tests") {
            setFilter("tests");
        } else if (location.pathname.replaceAll("/explore/", "") === "projects") {
            setFilter("projects");
        } else if (location.pathname.replaceAll("/explore/", "") === "assignments") {
            setFilter("assignments");
        } else if (location.pathname.replaceAll("/explore/", "") === "interviewer") {
            setFilter("interviewer");
        } else if (location.pathname.replaceAll("/explore/", "") === "mentor") {
            setFilter("mentor");
        } else if (location.pathname.replaceAll("/explore/", "") === "coach") {
            setFilter("coach");
        }
    }, [location.pathname])

    return (
        <div className='match-candidate-filter'>
            {
                <div className="overflow-y-scroll px-3" style={{ height: "310px" }}>
                    <Accordion>

                        <Accordion.Item eventKey={`${0}`} key={0}>
                            <Accordion.Header>
                                <p className="my-auto text-2b">{'Token Range'}</p>
                            </Accordion.Header>
                            <Accordion.Body>
                                {(tokenList || []).map((data, i) =>
                                    <SearchFilterItem
                                        item={data}
                                        key={i}
                                        index={i}
                                        onChecked={(e) => {
                                            onChecked(e, data.value, "token_range");
                                        }}
                                    />)}
                                {/* <div className="cep-slider-container cep-slider-display">

                                    <Slider min={0} max={100} range={true} defaultValue={[0, 0]} tipFormatter={value => `${value}`} onChange={(e) => setTokenRange(e)
                                    } />

                                    <div className="cep-slider-label-container mt-0">
                                        <div className="cep-slider-label cep-slider-left-label text-1bbb">
                                            0
                                        </div>
                                        <div className="cep-slider-label cep-slider-right-label text-1bbb">
                                            100
                                        </div>
                                    </div>
                                    <div className='mt-1'>Selected Range: <span className='fw-bold text-primary'>{tokenRange?.[0] || 0} - {tokenRange?.[1] || 100}</span></div>
                                </div> */}
                            </Accordion.Body>
                        </Accordion.Item>
                        <div className='my-1' />
                        {(filter !== "tests" && filter !== "interviewer" && filter !== "mentor" && filter !== "coach") && <>
                            <Accordion.Item eventKey={`${1}`} key={1}>
                                <Accordion.Header>
                                    <p className="my-auto text-2b">{'Duration Range'}</p>
                                </Accordion.Header>
                                <Accordion.Body>
                                    {(durationList || []).map((data, i) =>
                                        <SearchFilterItem
                                            item={data}
                                            key={i}
                                            index={i}
                                            onChecked={(e) => {
                                                onChecked(e, data.value, "duration_range");
                                            }}
                                        />)}
                                    {/* <div className="cep-slider-container cep-slider-display">

                                        <Slider min={0} max={100} range={true} defaultValue={[0, 0]} tipFormatter={value => `${value}`} onChange={(e) => setDurationRange(e)
                                        } />

                                        <div className="cep-slider-label-container mt-0">
                                            <div className="cep-slider-label cep-slider-left-label text-1bbb">
                                                0
                                            </div>
                                            <div className="cep-slider-label cep-slider-right-label text-1bbb">
                                                100
                                            </div>
                                        </div>
                                        <div className='mt-1'>Selected Range: <span className='fw-bold text-primary'>{durationRange?.[0] || 0} - {durationRange?.[1] || 100}</span></div>
                                    </div> */}
                                </Accordion.Body>
                            </Accordion.Item>
                            <div className='my-1' />
                        </>}
                        {(filter !== "interviewer" && filter !== "mentor" && filter !== "coach") && <>
                            <Accordion.Item eventKey={`${2}`} key={2}>
                                <Accordion.Header>
                                    <p className="my-auto text-2b">{'Level'}</p>
                                </Accordion.Header>
                                <Accordion.Body>
                                    {(levelList || []).map((data, i) =>
                                        <SearchFilterItem
                                            item={data}
                                            key={i}
                                            index={i}
                                            onChecked={(e) => {
                                                onChecked(e, data.value, "level");
                                            }}
                                        />)}
                                </Accordion.Body>
                            </Accordion.Item>
                            <div className='my-1' />
                        </>}
                        <Accordion.Item eventKey={`${3}`} key={3}>
                            <Accordion.Header>
                                <p className="my-auto text-2b">{'Skill'}</p>
                            </Accordion.Header>
                            <Accordion.Body>
                                {(mainSkillList || []).map((data, i) =>
                                    <SearchFilterItem
                                        item={data}
                                        key={i}
                                        index={i}
                                        onChecked={(e) => {
                                            onChecked(e, data.value, "skills");
                                        }}
                                    />)}
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </div>
            }
        </div>
    )
}

export default SearchFilter