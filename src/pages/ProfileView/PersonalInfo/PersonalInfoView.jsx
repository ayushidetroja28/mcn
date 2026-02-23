import { faBriefcase, faEnvelope, faLocationDot, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useState } from "react";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Upload } from "../../../assets";
import {
  ButtonComponent,
  Charts
} from "../../../components";
import { domainAPI, subDomainAPI } from "../../../services/slices/authSlice";
import { getLedgerAPI } from "../../../services/slices/gamificationSlice";
import { profileLevel } from "../../../utils/utils";
import './PersonalInfo.styles.scss';
import ChartsProfile from './ChartsProfile';

const PersonalInfoView = ({ data }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const goToEdit = () => {
    navigate("/profileview/personalInfo/edit");
  };

  useEffect(() => {
    dispatch(domainAPI());
    data?.domain && dispatch(subDomainAPI(data?.domain));
  }, [data])

  const { domainData, subDomainData } = useSelector((state) => state.auth);

  const [domain, setDomain] = useState("")
  const [subDomain, setSubDomain] = useState([])
  useEffect(() => {
    if (domainData?.length > 0) {
      domainData?.map((item) => {
        if (item?.id === data?.domain) {
          setDomain(item?.name)
        }
      })
    }
  }, [domainData])
  useEffect(() => {
    if (subDomainData?.length > 0) {
      let a = [];
      subDomainData?.map((item) => {
        data?.subdomain?.map((i2) => {
          if (item?.id === i2) {
            a.push(item?.subdomain)
          }
        })
      })
      setSubDomain(a);
    }
  }, [subDomainData])

  const [tab, setTab] = useState(1);
  const { candidateProfileData, candidateRankCardData } = useSelector(
    (state) => state.auth
  );

  const totalCount = (data) => {
    let count = 0;
    data?.map((item) => (count = count + item?.count));
    return count;
  };

  useEffect(() => {
    dispatch(getLedgerAPI());
  }, []);

  const { getLedgerData } = useSelector((state) => state.gamification);
  const { getUserPaymentData } = useSelector((state) => state.profile);
  console.log("---------------", getUserPaymentData);


  return (
    <div >
      <div className="profile-view-container" style={{ marginBottom: "8rem" }}>
        <div className="d-flex justify-content-between profile-header">
          <div className=' d-flex gap-3'>
            <div className='position-relative'>
              <img src={candidateProfileData?.profile_photo || Upload} alt="Swaroop Chandre" className={getUserPaymentData?.is_premium === 1 ? "profile-photo-pro" : "profile-photo"} />
              {getUserPaymentData?.is_premium === 1 && <div className="position-absolute" style={{ fontSize: "12px", top: "0px", right: "0px" }}>
                <p className="text-primary fw-bold  rounded rounded-1 bg-white px-1" >Pro</p>
              </div>}
            </div>
            <div className="profile-intro">
              <h1 className="user-name">{(candidateProfileData?.first_name || "") +
                " " +
                (candidateProfileData?.last_name || "")}</h1>
              <p className="user-title">{candidateProfileData?.current_designation || ""}</p>
              <div className='d-flex gap-3'>
                <div className="badge-container my-auto">
                  <div className="beginner-badge">
                    {profileLevel(candidateRankCardData?.profile_score || 0)?.levelText || "-"}
                  </div>
                </div>
              </div>
            </div>

          </div>
          {getUserPaymentData && (getUserPaymentData?.payment_type === 'partial' && <div>
            <ButtonComponent
              type="button"
              name="Upgrade Plan"
              size="sm"
              variant="primary"
              className="edit-button-2"
              onClick={() => navigate(`/profileview/payment/${getUserPaymentData?.payments?.[0]?.plan_id}/${getUserPaymentData?.payment_type ? getUserPaymentData?.payment_type : 'full'}`)}
              id="personal_info_edit_btn"
            />
          </div>)}
          {/* {getUserPaymentData && (getUserPaymentData?.no_of_free_days !== 9999 && (getUserPaymentData?.days_on_platform > getUserPaymentData?.no_of_free_days && <div>
            <ButtonComponent
              type="button"
              name="Upgrade Plan"
              size="sm"
              variant="primary"
              className="edit-button-2"
              onClick={() => navigate(`/profileview/payment/${getUserPaymentData?.payments?.[0]?.plan_id}/${getUserPaymentData?.payment_type ? getUserPaymentData?.payment_type : 'full'}`)}
              id="personal_info_edit_btn"
            />
          </div>))} */}

        </div>

        <div className="info-card mt-3">
          <div className="card-header d-flex justify-content-between">
            <h2 className="card-title">Basic Information</h2>
            <ButtonComponent
              type="button"
              name="EDIT"
              size="sm"
              variant="outline-primary"
              className="edit-button-2"
              onClick={goToEdit}
              id="personal_info_edit_btn"
            />
          </div>

          <div className="info-grid">
            {data?.title && <div className="info-group" >
              <div className="info-label">Title</div>
              <div className="info-value" id="personal_info_title">
                <span className="info-icon">
                  <FontAwesomeIcon icon={faUser} size="12" />
                </span>
                {data?.title}
              </div>
            </div>}
            {data?.first_name && <div className="info-group" >
              <div className="info-label">First Name</div>
              <div className="info-value" id="personal_first_name">
                <span className="info-icon"><FontAwesomeIcon icon={faUser} size="12" /></span>
                {data?.first_name}
              </div>
            </div>}
            {data?.last_name && <div className="info-group" >
              <div className="info-label">Last Name</div>
              <div className="info-value" id="personal_last_name">
                <span className="info-icon"><FontAwesomeIcon icon={faUser} size="12" /></span>
                {data?.last_name}
              </div>
            </div>}
            {data?.sex && <div className="info-group" >
              <div className="info-label">Gender</div>
              <div className="info-value" id="personal_sex">
                <span className="info-icon"><FontAwesomeIcon icon={faUser} size="12" /></span>
                {data?.sex}
              </div>
            </div>}

            <div className="info-group" >
              <div className="info-label">Email</div>
              <div className="info-value" id="personal_info_email">
                <span className="info-icon"><FontAwesomeIcon icon={faEnvelope} size="12" /></span>
                {data?.email}
              </div>
            </div>
            <div className="info-group" >
              <div className="info-label">Phone</div>
              <div className="info-value" id="personal_info_phone">
                <span className="info-icon"><FontAwesomeIcon icon={faPhone} size="12" /></span>
                {data?.phone}
              </div>
            </div>
            {data?.address?.zip_code && <div className="info-group" >
              <div className="info-label">Location</div>
              <div className="info-value" id="personal_info_phone">
                <span className="info-icon"><FontAwesomeIcon icon={faLocationDot} size="12" /></span>
                {data
                  ? data?.address?.zip_code +
                  " | " +
                  data?.address?.city +
                  " | " +
                  data?.address?.country
                  : ""}
              </div>
            </div>}
            {data?.total_experience && <div className="info-group" >
              <div className="info-label">Experience</div>
              <div className="info-value" id="personal_info_phone">
                <span className="info-icon"><FontAwesomeIcon icon={faBriefcase} size="12" /></span>
                {data.total_experience} year
              </div>
            </div>}
          </div>

        </div>

        <div className="stats-row mt-3">
          <div className="stat-card">
            <div className="stat-value">{candidateRankCardData?.profile_score || 0}</div>
            <div className="stat-label">Profile Score</div>
          </div>

          <div className="stat-card">
            <div className="stat-value">{profileLevel(candidateRankCardData?.profile_score || 0)?.level || 0}</div>
            <div className="stat-label">Level</div>
          </div>

          <div className="stat-card">
            <div className="stat-value"> {candidateRankCardData?.mcn_profile_rank || 0}/
              {candidateRankCardData?.total_candidates || 0}</div>
            <div className="stat-label">Rank</div>
            <div className="progress-trend">
              <span>↑</span> {candidateRankCardData?.score_change ? Number(candidateRankCardData?.score_change || 0).toFixed(1) : 0}%
            </div>
          </div>
        </div>

        <div className="graph-card mt-3">
          <h3 className="graph-title">Graph of Involvement</h3>
          <div className="graph-container">
            {candidateRankCardData?.profile_score_progress_data
              ?.length > 0 ? (
              <ChartsProfile
                id="right_sidebar_graph"
                data={
                  candidateRankCardData?.profile_score_progress_data
                }
              />
            ) : (
              <div
                id="right_sidebar_no_data_of_graph"
                className="shadow-sm rounded-2 p-1 bg-white graph-box"
                style={{ width: "170px" }}
              >
                <span className="graph-box-text">
                  Start your{" "}
                  <span className="graph-box-coin-count">
                    MCN
                  </span>{" "}
                  journey to grow in your career!!
                </span>
              </div>
            )}
          </div>
        </div>

        {getLedgerData?.meta?.length > 0 && <div className="badges-section mt-3">
          <h3 className="badges-title">Achievement Badges</h3>
          <div className="badges-grid">
            {getLedgerData?.meta?.map((item, index) => (
              <div className="badge-item">
                <div className="badge-circle ">
                  {/* earned */}
                  <span className="badge-number">{totalCount(item?.data)}</span>
                </div>
                <span className="badge-name">{item?.badge_name}</span>
              </div>
            ))}
          </div>
        </div>}

      </div>

      <div className="profile-next-bottom ">
        <div className="fixed-bottom">
          <div className="sub-div-next-bottom">
            <ButtonComponent
              id={`profile_next_btn`}
              className={`rounded-1 px-3 py-2 enable mt-4`}
              name={"NEXT SECTION"}
              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
              onClick={() => navigate("/profileview/softSkills")}
            />
          </div>
        </div>
      </div>
    </div>

  );
};

export default PersonalInfoView;
