import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import * as Icon from "react-feather";
import ReactPlayer from "react-player";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Col, Row } from "reactstrap";
import { ChatWindow, Loader } from "../../../components";
import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import TrainingCrumbs from "../../../components/TrainingCrumbs/TrainingCrumbs";
import TrainingDiscussions from "../../../components/TrainingDiscussions/TrainingDiscussions";
import TrainingNotes from "../../../components/TrainingNotes/TrainingNotes";
import TrainingOverview from "../../../components/TrainingOverview/TrainingOverview";
import TrainingQuestions from "../../../components/TrainingQuestions/TrainingQuestions";
import TrainingResources from "../../../components/TrainingResources/TrainingResources";
import VideoContentItem from "../../../components/VideoContentItem/VideoContentItem";
import { getEKSScaleStatusAPI } from "../../../services/slices/assignmentSlice";
import { createCodeServer, deleteCodeServer } from "../../../services/slices/projectSlice";
import { getSingleTrainingApi, getSingleTrainingOperationApi, putTrainingOperationApi, setTrainingDataEmpty, setTryYourSelfAPI } from "../../../services/slices/trainingSlice";
import EKSNotRunnigModal from "../../Projects/ProjectCodeOnline/EKSNotRunnigModal";
import LoadingModal from "../../ResumeInterview/Modal/LoadingModal";
import CreditModal from "./CreditModal";
import QuestionLayout from "./QuestionLayout";
import "./StartTraining.scss";

export default function ResumeTraining() {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  let id = location.search.replaceAll("?id=", "");
  const apiKey = process.env.REACT_APP_YOUTUBE_API_KEY;
  const cepPlanId = useRef(null);
  const [mainID, setMainID] = useState();
  const [key, setKey] = useState("overview");
  const counter = useRef();
  const [videoDuration, setVideoDuration] = useState(0);
  const playVideo = useRef(false);
  const section = useRef([]);
  const videoPlayed = useRef(0);
  const sectionIndex = useRef(0);
  const subSectionIndex = useRef(0);
  const subSectionType = useRef("Video");
  const [videoIDs, setVideoIDs] = useState([]);
  const [instanceID, setInstanceID] = useState();
  const [currentUrl, setCurrentUrl] = useState();
  const playerRef = useRef();
  const timer = useRef(null);
  const timer2 = useRef(null);
  const timingData = useRef([]);
  const active = useRef(0);
  const status = useRef("ongoing");
  const [elapsedTime, setElapsedTime] = useState(0);
  const channelName = useRef([]);
  const isAllCompleted = useRef(false);
  const [modal, setModal] = useState(false);
  const [sectionId, setSectionID] = useState("1");
  const [subSectionId, setSubSectionID] = useState("1.1");

  const [handsON, setHandsON] = useState(false);
  const [tryYourSelf, setTryYourSelf] = useState(false);
  const [codeServerUrl, setCodeServerUrl] = useState(false);
  const [codeserverId, setCodeserverId] = useState('');
  const [loaderText, setLoaderText] = useState(
    "Setting up the IDE"
  );//Initializing the IDE environment.
  const [text1, setText1] = useState(false);
  const [text2, setText2] = useState(false);
  const iframeRef = useRef(null);
  const [creatingModal, setCreatingModal] = useState(true);
  const [modalPointer, setModalPointer] = useState(false);
  const [loader, setLoader] = useState(false);
  const [updateDone, setUpdateDone] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFullScreen, setISFullScreen] = useState(false);
  const fullFrameRef = useRef(null);

  let counterCount = 11;

  useEffect(() => {
    return () => {
      timingData.current = [];
      clearTimeout(timer);
      clearTimeout(timer2);
      clearTimeout(timer.current);
      clearTimeout(timer2.current);
      playerRef.current = null;
      setCurrentUrl("");
      setInstanceID();
      setVideoIDs([]);
      dispatch(setTrainingDataEmpty());
    }
  }, [])

  useEffect(() => {
    if (updateDone) {
      let payload = {
        username: localStorage.getItem("user_name"),
        instance_id: String(instanceID),
        module_type: "project",
        ide_type: section.current[sectionIndex.current].subSection[subSectionIndex.current].ide_type || "jupyterNotebook",
      };
      if (section.current[sectionIndex.current].subSection[subSectionIndex.current].template_file) {
        payload.template_file = section.current[sectionIndex.current].subSection[subSectionIndex.current].template_file || ""
      }
      if (section.current[sectionIndex.current].subSection[subSectionIndex.current].data_files) {
        payload.data_files = section.current[sectionIndex.current].subSection[subSectionIndex.current].data_files || ""
      }

      playVideo.current = false;
      dispatch(createCodeServer(payload)).then((response) => {
        if (response) {
          setCodeServerUrl(response?.data?.url);
          setCodeserverId(response?.data?.id);
        } else {
          IDENotWorking();
        }
      });
      const timer = setTimeout(() => {
        setLoaderText("Initializing the IDE");
        setText1(true);
      }, 20000);
      return () => clearTimeout(timer);
    }
  }, [updateDone]);

  useEffect(() => {
    if (text1) {
      const timer = setTimeout(() => {
        setLoaderText("Configuring the IDE");//Customizing the IDE settings.
        setText2(true);
      }, 20000);
      return () => clearTimeout(timer);
    }
  }, [text1]);

  useEffect(() => {
    if (text2) {
      const timer = setTimeout(() => {
        setLoaderText("IDE is launching..10");//Launch sequence for IDE initiated
        setModalPointer(true);
      }, 20000);
      return () => clearTimeout(timer);
    }
  }, [text2]);

  useEffect(() => {
    if (modalPointer) {
      const interval = setInterval(() => {
        setLoaderText(`IDE is launching..${counterCount - 1}`);
        counterCount = counterCount - 1;
      }, 1000);
      const timer = setTimeout(() => {
        setCreatingModal(false);
        clearInterval(interval);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [modalPointer]);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime((prevElapsedTime) => prevElapsedTime + 1000);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatElapsedTime = (milliseconds) => {
    const seconds = Math.floor(milliseconds / 1000) % 60;
    const minutes = Math.floor(milliseconds / (1000 * 60)) % 60;
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));

    return `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
  };

  const formatTime = (value) => (value < 10 ? `0${value}` : `${value}`);

  useEffect(() => {
    if (instanceID && mainID) {
      if (!isAllCompleted.current) {
        setTimeout(() => apiCall30(), 30000);
      }
    }
  }, [instanceID, mainID])

  const getSecond = (time) => {
    return Math.trunc(new Date('1970-01-01T' + time + 'Z').getTime() / 1000);
  }

  function refresh() {
    if (subSectionType.current === "Video" || subSectionType.current === "HANDS-ON") {
      let time = playerRef?.current?.getCurrentTime();
      if (Math.trunc(time) == timingData.current?.[active.current]?.end) {
        if (Math.trunc(time) == timingData.current?.[active.current]?.end && timingData.current?.length - 1 == active.current) {
          setNextVideo();
        }
        if (Math.trunc(time) == timingData.current?.[active.current]?.end && timingData.current?.length - 1 > active.current) {
          setNextVideo();
        }
      }
    }
    timer2.current = setTimeout(refresh, 1000);
  }


  function apiCall30() {
    let a = [...section.current];
    a[sectionIndex.current].subSection[subSectionIndex.current].flag = "inprogress";
    if (subSectionType.current === "Video" || subSectionType.current === "HANDS-ON") {
      a[sectionIndex.current].subSection[subSectionIndex.current].time = Math.trunc(videoPlayed.current);
      a[sectionIndex.current].subSection[subSectionIndex.current].timing[active.current].flag = "inprogress";
      a[sectionIndex.current].subSection[subSectionIndex.current].timing[active.current].completed_time = Math.trunc(videoPlayed.current);
    }
    section.current = a;
    putApiCall();
    timer.current = setTimeout(apiCall30, 30000);
  }

  useEffect(() => {
    window.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const targetRef = useRef();
  const handleClick = (event) => {
    const targetArea = targetRef?.current;
    if (targetArea) {
      const rect = targetArea?.getBoundingClientRect();
      const isInside = event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (isInside) {
        console.log("--------handleClick------", event);

        playVideo.current = !playVideo.current;
      }
    }
  };

  const handleKeyDown = (event) => {
    if (event.code === 'Space') {
      console.log("--------handleKeyDown------", event);
      playVideo.current = !playVideo.current;
    }
  };
  console.log("--------playVideo.current------", playVideo.current);

  const getContent = () => {
    return (
      <div ref={targetRef} style={{ position: 'relative' }}>
        {/* Loader overlay */}
        {isLoading && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            zIndex: 10
          }}>
            <div style={{
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #3498db',
              borderRadius: '50%',
              width: '150px',
              height: '150px',
              animation: 'spin 1s linear infinite'
            }}></div>
            <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
          </div>
        )}
        <ReactPlayer
          ref={playerRef}
          controls
          width={"100%"}
          height={isFullScreen ? `100vh` : "475px"}
          url={currentUrl}
          onReady={(data) => {
            setVideoDuration(data.getDuration())
            playerRef.current.seekTo(timingData.current?.[active.current]?.start || 0, "seconds");
            setTimeout(() => refresh(), 1000);
            setIsLoading(false);
            playVideo.current = true;
          }}
          onPause={() => playVideo.current = false}
          onPlay={() => playVideo.current = true}
          playing={playVideo.current}
          onProgress={(data) => videoPlayed.current = data.playedSeconds}
          onEnded={setNextVideo}
          onBuffer={() => setIsLoading(true)} // Show loader when buffering
          onBufferEnd={() => setIsLoading(false)} // Hide loader when buffer ends
          onError={() => setIsLoading(false)} // Hide loader on error
        />
      </div>
    );
  };


  const sectionUpdate = () => {
    let b = [...section.current];
    b[sectionIndex.current].subSection[subSectionIndex.current].flag = "completed";
    // b[sectionIndex.current].subSection[subSectionIndex.current + 1].flag = "inprogress";
    if (b[sectionIndex.current].subSection[subSectionIndex.current]?.subSectionType) {
      if (b[sectionIndex.current].subSection[subSectionIndex.current]?.subSectionType === "Video" || b[sectionIndex.current].subSection[subSectionIndex.current]?.subSectionType === "HANDS-ON") {
        b[sectionIndex.current].subSection[subSectionIndex.current].time = Math.trunc(videoPlayed.current);
        b[sectionIndex.current].subSection[subSectionIndex.current].timing[active.current].flag = "completed";
        b[sectionIndex.current].subSection[subSectionIndex.current].timing[active.current].completed_time = Math.trunc(videoPlayed.current);
      }
    } else {
      b[sectionIndex.current].subSection[subSectionIndex.current].time = Math.trunc(videoPlayed.current);
      b[sectionIndex.current].subSection[subSectionIndex.current].timing[active.current].flag = "completed";
      b[sectionIndex.current].subSection[subSectionIndex.current].timing[active.current].completed_time = Math.trunc(videoPlayed.current);
    }

    section.current = b;
  }

  const setNextVideo = () => {
    setLoader(false);
    if (handsON) {
      dispatch(deleteCodeServer({ codeserverId: codeserverId, id: id })).then((res) => {
        if (res) {
          setTryYourSelf(false);
          setHandsON(false);
          setCodeServerUrl(false);
          setLoaderText('Setting up the IDE');
          setText1(false);
          setText2(false);
          setCreatingModal(true);
          setModalPointer(false);
        }
      });
    }
    if (timingData.current?.length - 1 > active.current) {
      let b = [...section.current];
      b[sectionIndex.current].subSection[subSectionIndex.current].timing[active.current].flag = "completed";
      b[sectionIndex.current].subSection[subSectionIndex.current].timing[active.current].completed_time = Math.trunc(videoPlayed.current);
      section.current = b;

      putApiCall();

      setCurrentUrl(timingData.current?.[active.current + 1]?.url)
      playerRef.current.seekTo(timingData.current?.[active.current + 1]?.start, "seconds");
      active.current = active.current + 1;
    } else {
      timingData.current = [];
      const index = videoIDs.findIndex((item) => item.id === counter.current) + 1;
      if (index < videoIDs?.length) {
        if (section.current[videoIDs?.[index]?.section].subSection[videoIDs?.[index]?.subIndex]?.subSectionType === "Question") {
          sectionUpdate();
          putApiCall();
          active.current = 0;
          const a = [...videoIDs];
          a[index - 1].flag = "completed";
          setVideoIDs(a);
          sectionIndex.current = a[index].section;
          subSectionIndex.current = a[index].subIndex;
          counter.current = a[index].id;
          subSectionType.current = "Question";
        } else {
          let c = [];
          section.current[videoIDs?.[index]?.section].subSection[videoIDs?.[index]?.subIndex]?.timing?.map((item) => {
            if (item.time === true) {
              c.push({ time: item.time, url: item.url, start: getSecond(item?.startTime), end: getSecond(item?.endTime) })
            } else {
              c.push({ time: item.time, url: item.url })
            }
          })
          timingData.current = c;

          sectionUpdate();

          putApiCall();
          active.current = 0;
          setCurrentUrl(c?.[0]?.url)

          const a = [...videoIDs];
          a[index - 1].flag = "completed";
          setVideoIDs(a);
          sectionIndex.current = a[index].section;
          subSectionIndex.current = a[index].subIndex;
          counter.current = a[index].id;
          if (section.current[videoIDs?.[index]?.section].subSection[videoIDs?.[index]?.subIndex].subSectionType === "HANDS-ON") {
            subSectionType.current = "HANDS-ON";
            setHandsON(true);
          } else {
            subSectionType.current = "Video";
            setHandsON(false);
            setTryYourSelf(false);
          }
        }
      }

      if (index === videoIDs?.length) {
        console.log("------enter stop");
        clearTimeout(timer2.current);
        timer2.current = null;
        clearTimeout(timer.current);
        timer.current = null;
        playVideo.current = false;
        setCurrentUrl("");
        section.current = onCompleteChangeSection();
        status.current = "done";
        sectionUpdate();
        const a = [...videoIDs];
        a[index - 1].flag = "completed";
        setVideoIDs(a);
        putApiCall();

      }
    }
  }

  const setNextSection = () => {
    timingData.current = [];
    const index = videoIDs.findIndex((item) => item.id === counter.current) + 1;
    if (index < videoIDs?.length) {
      if (section.current[videoIDs?.[index]?.section].subSection[videoIDs?.[index]?.subIndex]?.subSectionType === "Question") {
        sectionUpdate();
        putApiCall();
        active.current = 0;
        const a = [...videoIDs];
        a[index - 1].flag = "completed";
        setVideoIDs(a);
        sectionIndex.current = a[index].section;
        subSectionIndex.current = a[index].subIndex;
        counter.current = a[index].id;
        subSectionType.current = "Question";
      } else {
        let c = [];
        section.current[videoIDs?.[index]?.section].subSection[videoIDs?.[index]?.subIndex]?.timing?.map((item) => {
          if (item.time === true) {
            c.push({ time: item.time, url: item.url, start: getSecond(item?.startTime), end: getSecond(item?.endTime) })
          } else {
            c.push({ time: item.time, url: item.url })
          }
        })
        timingData.current = c;

        sectionUpdate();

        putApiCall();
        active.current = 0;
        setCurrentUrl(c?.[0]?.url)

        const a = [...videoIDs];
        a[index - 1].flag = "completed";
        setVideoIDs(a);
        sectionIndex.current = a[index].section;
        subSectionIndex.current = a[index].subIndex;
        counter.current = a[index].id;
        if (section.current[videoIDs?.[index]?.section].subSection[videoIDs?.[index]?.subIndex].subSectionType === "HANDS-ON") {
          subSectionType.current = "HANDS-ON";
          setHandsON(true);
        } else {
          subSectionType.current = "Video";
          setHandsON(false);
          setTryYourSelf(false);
        }
      }
    }

    if (index === videoIDs?.length) {
      console.log("------enter stop");
      clearTimeout(timer2.current);
      timer2.current = null;
      clearTimeout(timer.current);
      timer.current = null;
      playVideo.current = false;
      setCurrentUrl("");
      section.current = onCompleteChangeSection();
      status.current = "done";

      sectionUpdate();

      const a = [...videoIDs];
      a[index - 1].flag = "completed";
      setVideoIDs(a);
      putApiCall();

    }
  }
  const [eksModal, setEKSModal] = useState(false);

  const checkEKS = () => {
    dispatch(getEKSScaleStatusAPI()).then((getEKSRes) => {
      if (getEKSRes?.data?.is_scaled === true) {
        setUpdateDone(true);
      } else if (getEKSRes?.data?.is_scaled === false) {
        setCreatingModal(false);
        setEKSModal(true);
      } else {
        toast.error("Someting went wrong!");
        IDENotWorking();
      }
    })
  }

  const startJupyter = () => {
    setTryYourSelf(true);
    dispatch(setTryYourSelfAPI({ tryYourSelf: true }));
    checkEKS();
  }

  const endJupyter = () => {
    setLoader(true);
    dispatch(deleteCodeServer({ codeserverId: codeserverId, id: String(id) })).then((res) => {
      if (res) {
        dispatch(setTryYourSelfAPI({ tryYourSelf: false }));
        setTryYourSelf(false);
        setHandsON(false);
        setCodeServerUrl(false);
        setLoaderText('Setting up the IDE');
        setText1(false);
        setText2(false);
        setCreatingModal(true);
        setModalPointer(false);
        setUpdateDone(false);
        setNextVideo();
      }
    });
  }

  const onClickCloseEKSModal = () => {
    setEKSModal(false);
    setTryYourSelf(false);
    dispatch(setTryYourSelfAPI({ tryYourSelf: false }));
    setLoaderText('Setting up the IDE');
    setText1(false);
    setText2(false);
    setCreatingModal(true);
    setModalPointer(false);
    setUpdateDone(false);
  }

  const IDENotWorking = () => {
    setEKSModal(false);
    setTryYourSelf(false);
    dispatch(setTryYourSelfAPI({ tryYourSelf: false }));
    setLoaderText('Setting up the IDE');
    setText1(false);
    setText2(false);
    setCreatingModal(true);
    setModalPointer(false);
    setUpdateDone(false);
  }
  const setURLS = (index, index1) => {
    let b = [];
    if (JSON.parse(getSingleTrainingOperationData?.cources)[index].subSection[index1]?.subSectionType === "Question") {
      subSectionType.current = "Question";
    } else {
      if (JSON.parse(getSingleTrainingOperationData?.cources)[index].subSection[index1]?.subSectionType === "HANDS-ON") {
        subSectionType.current = "HANDS-ON";
        setHandsON(true);
      } else {
        subSectionType.current = "Video";
        setHandsON(false);
        setTryYourSelf(false);
      }
      JSON.parse(getSingleTrainingOperationData?.cources)[index].subSection[index1]?.timing?.map((item) => {
        if (item.time === true) {
          b.push({ time: item.time, url: item.url, start: getSecond(item?.startTime), end: getSecond(item?.endTime) })
        } else {
          b.push({ time: item.time, url: item.url })
        }
      })
      timingData.current = b;
      setCurrentUrl(b?.[0]?.url)
    }
  }

  useEffect(() => {
    if (id) {
      dispatch(getSingleTrainingOperationApi(id));
    }
  }, [id])

  const { getSingleTrainingData, getSingleTrainingOperationData, loading } = useSelector((state) => state.training);

  const fetchVideoInfo = async (url, last) => {
    try {
      let a = channelName.current;
      const videoId = url.split('v=')[1];
      const response = await axios.get(
        `https://www.googleapis.com/youtube/v3/videos?id=${videoId}&key=${apiKey}&part=snippet`
      );
      if (response?.data?.items[0]?.snippet?.channelTitle) {
        if (response?.data?.items[0]?.snippet?.channelTitle !== "myCareerNext") {
          a.push(response?.data?.items[0]?.snippet?.channelTitle);
          channelName.current = a;
        }
      }
      if (last === true) {
        setModal(true);
        if (a?.length === 0) {
          playVideo.current = true;
        }
      }
    } catch (error) {
      console.error('Error fetching video information:', error);
    }
  };

  useEffect(() => {
    if (getSingleTrainingOperationData?.cep_plan_id) {
      cepPlanId.current = getSingleTrainingOperationData?.cep_plan_id || null;
    }
  }, [getSingleTrainingOperationData])

  useEffect(() => {
    if (getSingleTrainingOperationData?.cources) {
      setInstanceID(getSingleTrainingOperationData?.id);
      setMainID(getSingleTrainingOperationData?.training_id);
      let id = getSingleTrainingOperationData?.training_id;
      dispatch(getSingleTrainingApi({ id }));

      section.current = JSON.parse(getSingleTrainingOperationData?.cources);
      let a = [];
      const isAllSectionCompleted = JSON.parse(getSingleTrainingOperationData?.cources).every(section =>
        section.subSection.every(sub =>
          sub.flag === "completed" &&
          sub.timing.every(t => t.flag === "completed")
        )
      );

      JSON.parse(getSingleTrainingOperationData?.cources)?.map((section, index) => section.subSection.map((subS, i) => {
        a.push({ flag: subS.flag, section: index, subIndex: i, id: subS.id });
        subS?.timing?.map((item, itemIndex) => {
          if (index === JSON.parse(getSingleTrainingOperationData?.cources).length - 1 && i === section.subSection.length - 1 && itemIndex === (subS.timing.length - 1)) {
            fetchVideoInfo(item?.url || "", true);//last url to open popup
          } else {
            fetchVideoInfo(item?.url || "", false);
          }
        })
      }));
      setVideoIDs(a);

      if (isAllSectionCompleted) {
        subSectionType.current = "Video";
        if (section.current?.[0]?.subSection?.[0]?.subSectionType) {
          section.current?.[0]?.subSection?.[0]?.subSectionType === "Video" && setURLS(0, 0);
        } else {
          setURLS(0, 0);
        }
        counter.current = "1.1";
        isAllCompleted.current = true;
        status.current = "done";
      } else {
        status.current = "ongoing";
        isAllCompleted.current = false;
        const index = a.findIndex((item) => item.flag === "inprogress");
        const index2 = a.findIndex((item) => item.flag === "pending");

        counter.current = a[index > 0 ? index : index2 > 0 ? index2 : 0]?.id;

        let getData = false;
        section.current.forEach((section, index) => {
          if (getData === false) {
            let indexMain = section.subSection.findIndex(item => item.flag === "inprogress");
            if (indexMain === -1) {
              indexMain = section.subSection.findIndex(item => item.flag === "pending");
            }
            if (indexMain >= 0) {
              sectionIndex.current = index;
              subSectionIndex.current = indexMain;
              if (section.subSection[indexMain]?.subSectionType === "Question") {
                getData = true;
                let mainI = section.subSection[indexMain]?.questions.findIndex((que, i2) => que?.flag === "inprogress");
                let mainI2 = section.subSection[indexMain]?.questions.findIndex((que, i2) => que?.flag === "pending");
                active.current = mainI > 0 ? mainI : mainI2 > 0 ? mainI2 : 0;
                subSectionType.current = "Question"
              } else {
                if (section.subSection[indexMain]?.subSectionType === "HANDS-ON") {
                  subSectionType.current = "HANDS-ON";
                  setHandsON(true);
                } else {
                  subSectionType.current = "Video";
                  setHandsON(false);
                }
                setURLS(index, indexMain);
                getData = true;
              }
            }
          }
        })
      }

    }
  }, [getSingleTrainingOperationData?.cources])

  const putApiCall = () => {
    let payload = {
      "id": instanceID,
      "training_id": mainID,
      "completed_hours": formatElapsedTime(elapsedTime),
      "token": getSingleTrainingData?.tokens_required,
      "status": status.current,
      "cources": section.current,
    }
    if (cepPlanId.current) {
      payload.cep_plan_id = cepPlanId.current;
    }
    dispatch(putTrainingOperationApi(payload)).then((res) => {
      if (res?.data?.statusCode === 200 && status.current === "done") {
        window.location = "/recommended_trainings/feedback?instance=" + instanceID + "&id=" + mainID;
      }
    })
  }

  const onChecked = (e, id) => {
    const index = videoIDs.findIndex((item) => item.id === id);
    const a = [...videoIDs];
    if (e === true) {
      a[index].flag = "completed";
    } else {
      a[index].flag = "pending";
    }
    setVideoIDs(a);
    if (e === true) {
      setNextVideo();
    }
  }

  const onMentor = () => {
    clearTimeout(timer2.current);
    timer2.current = null;
    clearTimeout(timer.current);
    timer.current = null;
    window.location = ("/mentor/schedule");
  }
  const clickOnCalender = () => {
    clearTimeout(timer2.current);
    timer2.current = null;
    clearTimeout(timer.current);
    timer.current = null;
    window.location = "/activity_calendar";
  }
  const clickOnShare = () => {
    window.location = `mailto:xyz@yourapplicationdomain.com?subject=myCareerNext&body=${location.pathname + location.search}`;

  }

  const onCompleteChangeSection = () => {
    const updatedArray = section.current.map(section => ({
      ...section,
      subSection: section.subSection.map(sub => ({
        ...sub,
        flag: "completed",
        timing: sub.timing.map(t => ({
          ...t,
          flag: "completed"
        }))
      }))
    }));
    return updatedArray;
  }

  const clickOnMarkASComplete = () => {
    let payload = {
      "id": instanceID,
      "training_id": mainID,
      "completed_hours": formatElapsedTime(elapsedTime),
      "token": getSingleTrainingData?.tokens_required,
      "status": "done",
      "cources": onCompleteChangeSection(),
    }
    if (cepPlanId.current) {
      payload.cep_plan_id = cepPlanId.current;
    }
    dispatch(putTrainingOperationApi(payload)).then((res) => {
      clearTimeout(timer2.current);
      timer2.current = null;
      clearTimeout(timer.current);
      timer.current = null;
      if (res?.data?.statusCode === 200) {
        window.location = "/recommended_trainings/feedback?instance=" + instanceID + "&id=" + mainID;
      }
    })
  }


  useEffect(() => {
    if (section.current?.length > 0) {
      let a = section.current;
      setSectionID(a?.[sectionIndex.current]?.id)
      setSubSectionID(a?.[sectionIndex.current].subSection?.[subSectionIndex.current]?.id)
      subSectionType.current = a?.[sectionIndex.current].subSection?.[subSectionIndex.current]?.subSectionType || "Video"
    }
  }, [section.current])

  const closeModal = () => {
    playVideo.current = true;
  }


  const enterFullScreen = () => {
    setISFullScreen(true);
    if (fullFrameRef.current) {
      if (fullFrameRef.current.requestFullscreen) {
        fullFrameRef.current.requestFullscreen();
      } else if (fullFrameRef.current.mozRequestFullScreen) { /* Firefox */
        fullFrameRef.current.mozRequestFullScreen();
      } else if (fullFrameRef.current.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
        fullFrameRef.current.webkitRequestFullscreen();
      } else if (fullFrameRef.current.msRequestFullscreen) { /* IE/Edge */
        fullFrameRef.current.msRequestFullscreen();
      }
    }
  };

  useEffect(() => {
    function onFullscreenChange() {
      if (!Boolean(document.fullscreenElement)) {
        setISFullScreen(false);
      }
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const exitFullScreen = () => {
    setISFullScreen(false);
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.mozCancelFullScreen) { /* Firefox */
      document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) { /* Chrome, Safari and Opera */
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) { /* IE/Edge */
      document.msExitFullscreen();
    }
  };

  const getICON = () => (isFullScreen ? <Icon.Minimize2 className="ficon my-auto cursor-pointer" size={20} onClick={() => exitFullScreen()} /> : <Icon.Maximize2 className="ficon my-auto cursor-pointer" size={20} onClick={() => enterFullScreen()} />)



  return (
    <div className="start-training-container">
      {eksModal && <EKSNotRunnigModal modal={eksModal} onClickCloseEKSModal={() => onClickCloseEKSModal()} />}

      {tryYourSelf && <LoadingModal modal={creatingModal} setModal={setCreatingModal} text={loaderText} />}
      {modal && channelName.current?.length > 0 && <CreditModal modal={modal} setModal={setModal} name={getSingleTrainingData?.training_name || "Training"} list={[...new Set(channelName.current)]} closeModal={closeModal} />}
      {getSingleTrainingData && <TrainingCrumbs name={getSingleTrainingData?.training_name || "Training"} />}
      {(loading || loader) && <Loader />}
      {/* <GiveFeedbackModal /> */}
      {getSingleTrainingData?.training_type === JSON.stringify("Beta") && <div className="beta-version"><a style={{ textDecoration: "none" }} >
        <h1 className="title-5 text-primary mb-0"><span className="d-flex" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>This course is a 'Beta' version, and we are actively working on updates. We would appreciate your <a href={`/trainings/feedback/${mainID}/${sectionId}/${subSectionId}`} target="_blank" style={{ textDecoration: "underline", marginLeft: "5px", marginRight: "5px" }}>feedback</a> to help us enhance the course.</span></h1>
      </a> </div>}
      <div className={`${getSingleTrainingData?.training_type === JSON.stringify("Beta") ? 'start-training-sub-wrapper-2' : 'start-training-sub-wrapper'}`}>
        <h1 className="header-1">
          {getSingleTrainingData?.training_name || "Training"}
        </h1>
        <div className="start-training-wrapper">
          <Row className="m-0 w-100 match-height">
            <Col md={!tryYourSelf ? "8" : "5"} sm="12">
              <div className={`${tryYourSelf ? 'start-training-content-container-jupitar' : 'start-training-content-container'}`}>
                <div className="position-relative" ref={fullFrameRef}>
                  <div >
                    {subSectionType.current === "Question" ? <QuestionLayout putApiCall={putApiCall} section={section.current} subSectionIndex={subSectionIndex.current} sectionIndex={sectionIndex.current} active={active.current} setNextSection={setNextSection} subSectionType={subSectionType.current} isFullScreen={isFullScreen} /> : getContent()}
                  </div>
                  <div
                    className="position-absolute d-flex justify-content-end align-items-end"
                    style={{
                      width: "16px",
                      height: "16px",
                      top: "14px",
                      right: "12px",
                    }}
                  > {getICON()}</div>
                </div>
                {!tryYourSelf && <div className="start-training-tools-container flex-wrap">
                  <ButtonPrimaryOutlined
                    backgroundColor="blue-blue"
                    title="VIEW CALENDAR"
                    onClick={() => clickOnCalender()}
                  />
                  <div className="start-training-tools-right-container flex-wrap gap-0">
                    <ButtonPrimaryOutlined
                      backgroundColor="blue-blue"
                      title="SHARE"
                      onClick={() => clickOnShare()}
                    />
                    {handsON && (section.current[sectionIndex.current].subSection[subSectionIndex.current].handson_visibility === 'yes' && (!tryYourSelf ? <ButtonPrimaryOutlined
                      backgroundColor="blue-blue"
                      title="Try it yourself!"
                      onClick={() => startJupyter()}
                    /> : <ButtonPrimaryOutlined
                      backgroundColor="blue-blue"
                      title="SAVE!"
                      onClick={() => { setLoader(true); endJupyter() }}
                    />))}
                    {/* <ButtonPrimaryOutlined
                      backgroundColor="blue-blue"
                      title="MARK as complete"
                      onClick={() => clickOnMarkASComplete()}
                    /> */}
                  </div>
                </div>}

              </div>
            </Col>
            <Col md={!tryYourSelf ? "4" : "7"} sm="12" className="p-0">
              <div className={`${tryYourSelf ? 'start-training-content-table-container-jupitar' : 'start-training-content-table-container'}`}>
                {!tryYourSelf ? <>
                  <div className="start-training-content-table-sub-container">
                    <h1 className="title-5">Table of Content</h1>
                    <div className="start-training-content-table-list-container" style={{ "height": "400px", overflowY: "scroll" }}>
                      {(section.current || []).map((item, index) => {
                        return (
                          <div className="video-content-item">
                            <Accordion defaultActiveKey={String(sectionIndex.current + 1)} >
                              <Accordion.Item eventKey={`${item.id}`} key={item.id}>
                                <Accordion.Header>
                                  <p className="my-auto text-2b">{(index + 1) + ": " + (item?.sectionTitle || "")}</p>                            </Accordion.Header>
                                <Accordion.Body>
                                  {(item?.subSection || []).map((data, i) =>
                                    <VideoContentItem
                                      item={data}
                                      key={i}
                                      index={data.id}
                                      counter={counter.current}
                                      duration={videoDuration}
                                      onClick={() => {
                                        counter.current = data.id;
                                        sectionIndex.current = index;
                                        subSectionIndex.current = i;
                                        setURLS(index, i);
                                      }}
                                      startPlayVideo={playVideo.current}
                                      playerRef={playerRef}
                                      playing={counter.current === data.id ? playVideo.current : false}
                                      totalDuration={counter.current === data.id ? videoDuration : ""}
                                      videoPlayed={counter.current === data.id ? videoPlayed.current : ""}
                                      flag={videoIDs[videoIDs.findIndex((item) => item.id === data.id) || 0]?.flag || false}
                                      onChecked={(e) => {
                                        // onChecked(e, data.id);
                                      }}
                                    />)}

                                </Accordion.Body>

                              </Accordion.Item>

                            </Accordion>
                          </div>
                        );


                      })}
                    </div>
                    <div className="start-training-content-table-button-container">
                      <ButtonPrimary
                        onClick={() => onMentor()}
                        title="SCHEDULE Session with Mentor"
                        backgroundColor="blue-blue"
                      />
                    </div>
                  </div>
                </> : <div>
                  <div className="iframe-container" ref={iframeRef}>
                    <div className="position-relative h-100 w-100">
                      <div className="project-code-online-iframe-container2 h-100 w-100">
                        {modalPointer && (
                          <iframe
                            id={`code_iframe`}
                            src={codeServerUrl}
                            frameBorder="0"
                            allow="https://*.mycareernext.com"
                            className="project-code-online-iframe"
                          ></iframe>
                        )}
                      </div>

                    </div>
                  </div>
                </div>}
              </div>
            </Col>
          </Row>
        </div>
        {tryYourSelf && <>
          <div className="start-training-tools-container flex-wrap">
            <ButtonPrimaryOutlined
              backgroundColor="blue-blue"
              title="VIEW CALENDAR"
              onClick={() => clickOnCalender()}
            />
            <div className="start-training-tools-right-container flex-wrap gap-0">
              <ButtonPrimaryOutlined
                backgroundColor="blue-blue"
                title="SHARE"
                onClick={() => clickOnShare()}
              />
              {handsON && (section.current[sectionIndex.current].subSection[subSectionIndex.current].handson_visibility === 'yes' && (!tryYourSelf ? <ButtonPrimaryOutlined
                backgroundColor="blue-blue"
                title="Try it yourself!"
                onClick={() => startJupyter()}
              /> : <ButtonPrimaryOutlined
                backgroundColor="blue-blue"
                title="SAVE!"
                onClick={() => { setLoader(true); endJupyter() }}
              />))}
              {/* <ButtonPrimaryOutlined
                backgroundColor="blue-blue"
                title="MARK as complete"
                onClick={() => clickOnMarkASComplete()}
              /> */}
            </div>
          </div>
          <div className="start-training-content-table-sub-container">
            <h1 className="title-5">Table of Content</h1>
            <div className="start-training-content-table-list-container" style={{ "height": "400px", overflowY: "scroll" }}>

              {(section.current || []).map((item, index) => {
                return (
                  <div className="video-content-item">
                    <Accordion defaultActiveKey={String(sectionIndex.current + 1)} >
                      <Accordion.Item eventKey={`${item.id}`} key={item.id}>
                        <Accordion.Header>
                          <p className="my-auto text-2b">{(index + 1) + ": " + (item?.sectionTitle || "")}</p>                        </Accordion.Header>
                        <Accordion.Body>
                          {(item?.subSection || []).map((data, i) =>
                            <VideoContentItem
                              item={data}
                              key={i}
                              index={data.id}
                              counter={counter.current}
                              duration={videoDuration}
                              onClick={() => {
                                toast.info("First finish your work!");
                                // counter.current = data.id;
                                // sectionIndex.current = index;
                                // subSectionIndex.current = i;
                                // setURLS(index, i);
                              }}
                              startPlayVideo={playVideo.current}
                              playerRef={playerRef}
                              playing={counter.current === data.id ? playVideo.current : false}
                              totalDuration={counter.current === data.id ? videoDuration : ""}
                              videoPlayed={counter.current === data.id ? videoPlayed.current : ""}
                              flag={videoIDs[videoIDs.findIndex((item) => item.id === data.id) || 0]?.flag || false}
                              onChecked={(e) => {
                                // onChecked(e, data.id);
                              }}
                            />)}

                        </Accordion.Body>

                      </Accordion.Item>

                    </Accordion>
                  </div>
                );


              })}
            </div>
            <div className="start-training-content-table-button-container">
              <ButtonPrimary
                onClick={() => onMentor()}
                title="SCHEDULE Session with Mentor"
                backgroundColor="blue-blue"
              />
            </div>
          </div>
        </>}
      </div>
      <div className="mt-3">
        <Tabs
          defaultActiveKey="profile"
          id="justify-tab-example"
          className="mb-3 training-tabs-button-container d-flex flex-nowrap overflow-y-scroll"
          variant="underline"
          activeKey={key}
          onSelect={(k) => setKey(k)}
        >
          <Tab eventKey="overview" title="Overview">
            <TrainingOverview getSingleTrainingData={getSingleTrainingData} />
          </Tab>
          <Tab eventKey="notes" title="Notes">
            {instanceID && mainID && (<TrainingNotes training_id={mainID} training_instance_id={instanceID} section_id={sectionId} subsection_id={subSectionId} />)}
          </Tab>
          <Tab eventKey="resources" title="Resources">
            <TrainingResources resources={getSingleTrainingData?.resources} />
          </Tab>
          <Tab eventKey="questions" title="Questions">
            <TrainingQuestions onClick={onMentor} />
          </Tab>
          <Tab eventKey="discussions" title="Discussions">
            {mainID && <TrainingDiscussions training_id={mainID} />}
          </Tab>
        </Tabs>
      </div>
      {getSingleTrainingData?.training_name === "IS-IS Training" ? <ChatWindow url="https://udify.app/chatbot/Yv1efzi9PuDg2OCe" /> : getSingleTrainingData?.training_name === "IS-IS and OSPF" ? <ChatWindow url="https://udify.app/chatbot/cK51j6MWpK6Pf8zY" /> : getSingleTrainingData?.training_name === "Linear Regression" ? <ChatWindow url="https://udify.app/chatbot/0IUFvsW1m5EQHgel" /> : getSingleTrainingData?.training_name === "K-Means Clustering" ? <ChatWindow url="https://udify.app/chatbot/owulUcyzNgDdoHjT" /> : getSingleTrainingData?.training_name === "Random Forest" ? <ChatWindow url="https://udify.app/chatbot/XAdXONSuJkNDhMMY" /> : <></>}

      {getSingleTrainingData?.training_name === "Fundamentals of AI and ML" ? <ChatWindow url="https://udify.app/chatbot/ic1Bd7cSgQW3TLzw" /> : getSingleTrainingData?.training_name === "Introduction to AI & ML" ? <ChatWindow url="https://udify.app/chatbot/7PuTg5XzOHC8uclt" /> : getSingleTrainingData?.training_name === "Mastering Generative AI" ? <ChatWindow url="https://udify.app/chatbot/i9CpxtXx1E05MsKf" /> : getSingleTrainingData?.training_name === "Zero to Hero for ML Engineers" ? <ChatWindow url="https://udify.app/chatbot/JjVSQSnFlWWDEwxk" /> : <></>}
    </div>
  );
}
// const getContent = () => {
//   if (data[counter.current].type === "video") {
//     return (
//       <ReactPlayer
//         ref={playerRef}
//         controls
//         width={"100%"}
//         height={"430px"}
//         url={data[counter.current].url}
//         onReady={(data) => setVideoDuration(data.getDuration())}
//         onPause={() => playVideo.current = false}
//         onPlay={() => playVideo.current = true}
//         playing={playVideo.current}
//         onProgress={(data) => setVideoPlayed(data.playedSeconds)}
//       />
//     );
//   }
//   if (data[counter.current].type === "audio") {
//     return <audio controls src={data[counter.current].source}></audio>;
//   }
//   if (data[counter.current].type === "doc") {
//     return (
//       <iframe
//         src="https://www.africau.edu/images/default/sample.pdf"
//         width="100%"
//         height="430"
//       ></iframe>
//     );
//   }
// };

