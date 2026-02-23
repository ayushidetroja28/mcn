import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader } from "../../../components";
import TokenCreditModal from "../../../components/TokenCreditModal";
import { socialList, socialListModal } from "../../../constants";
import { getCandidateProfileAPI, getCandidateRankCardAPI } from "../../../services/slices/authSlice";
import { postPersonalInfo } from "../../../services/slices/personalInfoSlice";
import "./SocialLinks.styles.scss";
import SocialLinksEdit from "./SocialLinksEdit";
import SocialLinksView from "./SocialLinksView";
import { getTokenTransactionsApi } from "../../../services/slices/tokenSlice";
import NavigationAskingModal from "../../../components/NavigationAskingModal";
import { getCEPActions } from "../../../services/slices/cepSlice";
import { toast } from "react-toastify";

const SocialLinks = () => {
  const [data, setData] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location?.pathname;
  const { response } = useSelector((state) => state?.personalInfo?.data);
  const externalLinks = response?.external_links;
  const [tokenModal, setTokenModal] = useState(false);
  const [navigationModal, setNavigationModal] = useState(false);
  const [creditedToken, setCreditedToken] = useState(0);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const headers = {
      headers: { Authorization: `Bearer ${token}` },
    };
    dispatch(postPersonalInfo(headers));
    dispatch(getCandidateProfileAPI({
      "candidate_ids": [
        Number(localStorage.getItem("user_id"))
      ]
    }));
    dispatch(getTokenTransactionsApi());
  }, []);

  const handleSocialLinkSubmit = (values) => {

    const token = localStorage.getItem("token");
    const headers = {
      headers: { Authorization: `Bearer ${token}` },
    };
    const payloadValues = values.map((item) => {
      if (item.id === undefined) {
        const { id, ...rest } = item;
        return rest;
      }
      return item;
    });

    const payload = {
      external_links: payloadValues,
    };

    axios
      .post(process.env.REACT_APP_USER_PROFILE_API + "/user-profile-management", payload, headers)
      .then((res) => {
        setLoad(false);
        if (res?.data?.statusCode === 200) {
          dispatch(getCandidateRankCardAPI());
          dispatch(getCandidateProfileAPI({
            "candidate_ids": [
              Number(localStorage.getItem("user_id"))
            ]
          }));
          if (res?.data?.response?.token?.status === 200) {
            setCreditedToken(res?.data?.response?.token?.tokens_credited)
            setTokenModal(true);
          } else {
            onClickSubmit();
          }
        } else {
          toast.error('Something went wrong!');
        }
      }).catch((err) => {
        toast.error('Something went wrong!');
        setLoad(false);
        const statusCode = err?.response?.status;
        if (statusCode === 401) {
          if (window.location.search) {
            localStorage.setItem("last_path", window.location.pathname + window.location.search);
          } else {
            localStorage.setItem("last_path", window.location.pathname);
          }
          window.location = `/signin`;
        }
      });
  };

  useEffect(() => {
    const newArr = [];
    const socialData = [...socialList, ...socialListModal];

    // Comparing data with API response and preparing new array
    externalLinks &&
      externalLinks?.filter(function (o1) {
        return socialData?.some(function (o2) {
          if (o1.type === o2.name) {
            newArr.push({
              id: o1.id,
              link: o1.link,
              name: o1.type,
              user_id: o1.user_id,
              type: o1.type,
              imgUrl: o2.imgUrl,
            });
          }
        });
      });
    setData(newArr);

    (externalLinks === null || externalLinks === undefined || externalLinks?.length === 0) &&
      navigate("/profileview/sociallinks/add");
  }, [externalLinks]);

  const onClickSubmit = () => {
    dispatch(getCEPActions()).then((response) => {
      setTokenModal(false);
      let status = response.data.response;
      if (status?.onboarded === "pending") {
        setNavigationModal(true);
      } else if (status?.onboarded === "done") {
        navigate("/explore/trainings");
      }
    })
  }

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  }, [])

  return (
    <>
      {load && <Loader />}
      {tokenModal && <TokenCreditModal modal={tokenModal} setModal={setTokenModal} token={creditedToken} message="by adding social links." path="/profileview/personalInfo" onClickSubmit={onClickSubmit} />}
      {navigationModal && <NavigationAskingModal modal={navigationModal} setModal={setNavigationModal} />}
      {(pathName === "/profileview/sociallinks" && externalLinks !== null) ? (
        <SocialLinksView externalLinks={externalLinks} />
      ) : pathName === "/profileview/sociallinks/add" ? (
        <SocialLinksEdit
          setLoad={setLoad}
          data={data}
          externalLinks={externalLinks}
          handleSocialLinkSubmit={handleSocialLinkSubmit}
        />
      ) : <></>}

      {pathName === "/profileview/sociallinks/edit" && (
        <SocialLinksEdit
          setLoad={setLoad}
          data={data}
          externalLinks={externalLinks}
          handleSocialLinkSubmit={handleSocialLinkSubmit}
        />
      )}
    </>
  );
};

export default SocialLinks;
