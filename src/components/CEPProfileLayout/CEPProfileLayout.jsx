import { Outlet } from "react-router-dom";
import Card from "react-bootstrap/Card";
import { BsArrowDown, BsArrowUp } from "react-icons/bs";
import { useSelector } from "react-redux";
import avatar from "../../assets/images/avatar1.jpg";
import spider from "../../assets/images/spider-profile.png";
import Charts from "../Charts";
import "./CEPProfileLayout.css";
import CEPCoinsCollected from "../CEPCoinsCollected/CEPCoinsCollected";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";
import { getLedgerAPI } from "../../services/slices/gamificationSlice";
import { getCandidateRankCardAPI } from "../../services/slices/authSlice";

import {
  BADGE1,
  BADGE2,
  BADGE3,
  BADGE4,
  BADGE5,
  BADGE6,
  BADGE7,
} from "../../assets";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { profileLevel, profileLevelImage, profileLevelImageText } from "../../utils/utils";

export default function CEPProfileLayout() {
  const { candidateProfileData, candidateRankCardData } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getLedgerAPI());
    dispatch(getCandidateRankCardAPI());
  }, []);

  const { getLedgerData } = useSelector((state) => state.gamification);
  const { getTokenTransactionsData } = useSelector((state) => state.token);

  const icon = (index) => {
    return index === 0
      ? BADGE1
      : index === 1
        ? BADGE2
        : index === 2
          ? BADGE3
          : index === 3
            ? BADGE4
            : index === 4
              ? BADGE5
              : index === 5
                ? BADGE6
                : BADGE7;
  };

  const totalCount = (data) => {
    let count = 0;
    data?.map((item) => (count = count + item?.count));
    return count;
  };

  return (
    <div className="cep-profile-layout-container">
      <div className="cep-profile-layout-outlet-container">
        <Outlet />
      </div>
      <div className=" app-right-cep-profile-layout cep-profile-wide-screen-container">
        {/* <CEPCoinsCollected tokens={getTokenTransactionsData} /> */}
        <Card className="graph-div">
          <div className="Polygon-Copy-4">
            <div className="Bitmap">
              <Card.Img className="spider-img" variant="top" src={profileLevelImage(candidateRankCardData?.profile_score || 0) || spider} />
            </div>
          </div>
          <Card.Body>
            <Card.Title>{profileLevel(candidateRankCardData?.profile_score || 0)?.levelText || "-"}</Card.Title>
            <Card.Text>{profileLevelImageText((candidateRankCardData?.profile_score || 0))}</Card.Text>
            <div className="d-flex justify-content-between graph-text profile-score">
              <div className="">
                <h4>{candidateRankCardData?.profile_score || 0}</h4>
                <p>PROFILE SCORE</p>
              </div>
              <div className="boder-divider">
                <h4>{candidateProfileData?.level || 0}</h4>
                <p>LEVEL</p>
              </div>
              <div>
                <h4>
                  {candidateRankCardData?.mcn_profile_rank || 0}/
                  {candidateRankCardData?.total_candidates || 0}
                </h4>
                <p>RANK</p>
              </div>
            </div>
            <div className="chart">
              <h6>Graph of evolvement</h6>
              <div className="d-flex flex-column flex-xs-column flex-sm-row flex-lg-row flex-xl-row align-items-center justify-content-between">
                {candidateRankCardData?.profile_score_progress_data?.length >
                  0 ? (
                  <Charts
                    data={candidateRankCardData?.profile_score_progress_data}
                  />
                ) : (
                  <div
                    className="shadow-sm rounded-2 p-1 bg-white graph-box"
                    style={{ width: "170px" }}
                  >
                    <span className="graph-box-text">
                      Start your{" "}
                      <span className="graph-box-coin-count">MCN</span> journey
                      to grow in your career!!
                    </span>
                  </div>
                )}
                <div className="chart-lef-text">
                  <p>Score change by</p>
                  <h4>
                    {candidateRankCardData?.score_change
                      ? Number(
                        candidateRankCardData?.score_change || 0
                      ).toFixed(1)
                      : 0}
                    % <BsArrowUp />
                    {/* <BsArrowDown /> */}
                  </h4>
                </div>
              </div>
            </div>
            <div className="hexagon-wrapper">
              {getLedgerData?.meta?.map((item, index) => (
                <div className="position-relative">
                  <img src={icon(index)} width={48} height={48} />
                  <span
                    className="text-white position-absolute"
                    style={{ left: "42%", top: "21%" }}
                  >
                    {totalCount(item?.data)}
                  </span>
                </div>
              ))}
              {/* <span className="hexagon brown">10</span>
              <span className="hexagon silver">2</span>
              <span className="hexagon turquoise">0</span>
              <span className="hexagon red">0</span>
              <span className="hexagon malachite">0</span>
              <span className="hexagon blue">0</span>
              <span className="hexagon yellow">0</span> */}
            </div>
          </Card.Body>
        </Card>
      </div>
      <div className="cep-profile-small-screen-container navigation-layout-content-container navigation-layout-collapsable-content-container">
        <a
          className="take-test-sidebar-button"
          data-bs-toggle="offcanvas"
          href="#offcanvasExample"
          role="button"
          aria-controls="offcanvasRight"
          data-bs-target="#offcanvasRight"
        >
          <img
            className="take-test-layout-menu-image"
            src={leftArrow}
            alt="menu"
          />
        </a>
        <div
          class="offcanvas offcanvas-end"
          tabindex="-1"
          id="offcanvasRight"
          aria-labelledby="offcanvasRightLabel"
        >
          <div class="offcanvas-header">
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
          <div class="offcanvas-body">
            <div className="app-right-cep-profile-layout">
              {/* <CEPCoinsCollected /> */}
              <Card className="graph-div mt-4">
                <div className="Polygon-Copy-4">
                  <div className="Bitmap">
                    <Card.Img
                      className="spider-img"
                      variant="top"
                      src={spider}
                    />
                  </div>
                </div>
                <Card.Body>
                  <Card.Title>{profileLevel(candidateRankCardData?.profile_score || 0)?.levelText || "-"}</Card.Title>
                  <Card.Text>spiderman</Card.Text>
                  <div className="d-flex justify-content-between graph-text profile-score">
                    <div className="">
                      <h4>{candidateRankCardData?.profile_score || 0}</h4>
                      <p>PROFILE SCORE</p>
                    </div>
                    <div className="boder-divider">
                      <h4>{profileLevel(candidateRankCardData?.profile_score || 0)?.level || 0}</h4>
                      <p>LEVEL</p>
                    </div>
                    <div>
                      <h4>
                        {candidateRankCardData?.mcn_profile_rank || 0}/
                        {candidateRankCardData?.total_candidates || 0}
                      </h4>
                      <p>RANK</p>
                    </div>
                  </div>
                  <div className="chart">
                    <h6>Graph of evolvement</h6>
                    <div className="d-flex flex-column flex-xs-column flex-sm-row flex-lg-row flex-xl-row align-items-center justify-content-between">
                      {candidateRankCardData?.profile_score_progress_data
                        ?.length > 0 ? (
                        <Charts
                          data={
                            candidateRankCardData?.profile_score_progress_data
                          }
                        />
                      ) : (
                        <div
                          className="shadow-sm rounded-2 p-1 bg-white graph-box"
                          style={{ width: "170px" }}
                        >
                          <span className="graph-box-text">
                            Start your{" "}
                            <span className="graph-box-coin-count">MCN</span>{" "}
                            journey to grow in your career!!
                          </span>
                        </div>
                      )}
                      <div className="chart-lef-text">
                        <p>Score change by</p>
                        <h4>
                          {candidateRankCardData?.score_change
                            ? Number(
                              candidateRankCardData?.score_change || 0
                            ).toFixed(1)
                            : 0}
                          % <BsArrowUp />
                          {/* <BsArrowDown /> */}
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="hexagon-wrapper">
                    {getLedgerData?.meta?.map((item, index) => (
                      <div className="position-relative">
                        <img src={icon(index)} width={48} height={48} />
                        <span
                          className="text-white position-absolute"
                          style={{ left: "42%", top: "21%" }}
                        >
                          {totalCount(item?.data)}
                        </span>
                      </div>
                    ))}
                    {/* <span className="hexagon brown">10</span>
                    <span className="hexagon silver">2</span>
                    <span className="hexagon turquoise">0</span>
                    <span className="hexagon red">0</span>
                    <span className="hexagon malachite">0</span>
                    <span className="hexagon blue">0</span>
                    <span className="hexagon yellow">0</span> */}
                  </div>
                </Card.Body>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
