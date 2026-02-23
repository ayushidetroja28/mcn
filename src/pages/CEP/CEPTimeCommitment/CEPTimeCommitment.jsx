import { useEffect, useState } from "react";
import CEPSlider from "../../../components/CEPSlider/CEPSlider";
import "./CEPTimeCommitment.css";
import rightArrow from "../../../assets/images/survey/right-arrow.png";
import {
  ButtonSecondary,
  ButtonSecondaryOutlined,
} from "../../../components/Buttons/Buttons";
import { useNavigate } from "react-router-dom";
import * as Icon from "react-feather";
import CEPTip from "../../../components/CEPTip/CEPTip";
import { useDispatch } from "react-redux";
import {
  onBoardCEPPanUser,
  setTimeCommitment,
} from "../../../services/slices/cepSlice";
import { useSelector } from "react-redux";
import leftArrow from "../../../assets/images/survey/left-arrow-blue.png";
import { toast } from "react-toastify";
import { ButtonComponent, Loader } from "../../../components";
import Slider from "rc-slider";
import 'rc-slider/assets/index.css';
import { MINUS_BTN, PLUS_BTN } from "../../../assets";


export default function CEPTimeCommitment() {
  const { aspired_positions, loading, time_commitment_1, time_commitment_2, short_term_goals } =
    useSelector((state) => state.cep);
  const [sliderOne, setSliderOne] = useState(time_commitment_1);
  const [sliderTwo, setSliderTwo] = useState(time_commitment_2);
  const [showTip, setShowTip] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (time_commitment_1) {
      setSliderOne(time_commitment_1);
    }
    if (time_commitment_2) {
      setSliderTwo(time_commitment_2);
    }
  }, []);

  const handleClick = (value1, value2) => {
    //   {
    //     "aspired_position_id": 12,
    //     "time_commitment": {
    //         "weekday_commitment": 4,
    //         "weekend_commitment": 5
    //     }
    // }
    let payload = {
      aspired_position_id:
        aspired_positions["short term"][short_term_goals].aspire_position_id,
      time_commitment: {
        weekday_commitment: value1,
        weekend_commitment: value2,
      },
    };
    dispatch(onBoardCEPPanUser(payload)).then((res) => {
      if (res?.data?.status === 200) {
        navigate("/cep_overview");
      } else {
        toast.error(res?.data?.response || res?.data?.error);
      }
    });
  };

  return (
    <div className="cep-time-commitment-container cep-career-goals-container w-auto">
      {loading && <Loader />}
      <div>
        <h1 className="text-tiny-semi-normal cep-career-goals-step-text">
          STEP 2/2
        </h1>
        <h1 className="header-1">Time Commitment</h1>
        <div className="cep-sliders-main-container">
          <div className="cep-slider-one-container">
            <div className="cep-slider-one-text-container cep-slider-text-container">
              <h1 className="text-1a cep-slider-one-text">
                How much time can you commit on
              </h1>
              <h1 className="text-1a cep-slider-one-text-2">
                weekdays?<span className="cep_mandatory_asterix">*</span>
              </h1>
            </div>
            {/* <Slider value={sliderOne} min={0} max={40} onChange={(e) => setSliderOne(e)
            } /> */}
            <div className="d-flex gap-3">
              <img src={MINUS_BTN} height={24} className="cursor-pointer my-auto" onClick={() => sliderOne > 0 && setSliderOne(sliderOne - 1)} />
              <div className="p-2 border border-1 rounded rounded-1" style={{ width: "100px" }}>
                <div className="text-center" >{sliderOne} HRS</div>
              </div>
              <img src={PLUS_BTN} height={20} className="cursor-pointer my-auto" onClick={() => sliderOne < 40 && setSliderOne(sliderOne + 1)} />
            </div>
            {/* <CEPSlider
              value={sliderOne}
              maxHours={40}//120
              onChange={(value) => setSliderOne(value)}
            /> */}
          </div>
          <div className="cep-slider-one-container">
            <div className="cep-slider-one-text-container cep-slider-text-container">
              <h1 className="text-1a cep-slider-one-text">
                How much time can you commit on
              </h1>
              <h1 className="text-1a cep-slider-one-text-2">
                weekends?<span className="cep_mandatory_asterix">*</span>
              </h1>
            </div>
            <div className="d-flex gap-3">
              <img src={MINUS_BTN} height={24} className="cursor-pointer my-auto" onClick={() => sliderTwo > 0 && setSliderTwo(sliderTwo - 1)} />
              <div className="p-2 border border-1 rounded rounded-1" style={{ width: "100px" }}>
                <div className="text-center" >{sliderTwo} HRS</div>
              </div>
              <img src={PLUS_BTN} height={20} className="cursor-pointer my-auto" onClick={() => sliderTwo < 20 && setSliderTwo(sliderTwo + 1)} />
            </div>
            {/* <CEPSlider
              value={sliderTwo}
              maxHours={20}//48
              onChange={(value) => setSliderTwo(value)}
            /> */}
          </div>
        </div>
        <div className="cep-time-commitment-total-time-container">
          <h1 className="header-6 cep-time-commitment-total-time-text">
            Total time commitment/week:
          </h1>
          <div className="cep-time-commitment-total-time-display text-tiny-semi-normal">
            {sliderOne + sliderTwo} HRS
          </div>
        </div>
      </div>
      <div className="cep-career-goals-button-container">
        <div className="question-container-footer w-100">
          <div className="question-next-button-container cep-career-goals-button-container gap-1">
            <ButtonComponent
              name="BACK"
              size="md"
              backgroundColor="blue-blue"
              variant="outline-primary"
              iconBack={<Icon.ArrowLeft className="ficon me-2" size={16} />}
              onClick={() =>
                dispatch(
                  setTimeCommitment({
                    sliderOne,
                    sliderTwo,
                  })
                ).then(() => navigate("/cep_ultimate_goal"))
              }
            />
            <ButtonComponent
              size="md"
              name={"NEXT"}
              iconFront={<Icon.ArrowRight className="ficon ms-3" size={16} />}
              disabled={sliderOne === 0 || sliderTwo === 0}
              backgroundColor="blue-blue"
              frontImage={rightArrow}
              onClick={() => {
                dispatch(
                  setTimeCommitment({
                    sliderOne,
                    sliderTwo,
                  })
                ).then(() => {
                  handleClick(sliderOne, sliderTwo);
                });
              }}
            />
          </div>
        </div>
      </div>
      {/* <div className="cep-tip-container-main">
        {sliderOne + sliderTwo === 0 && showTip && (
          <CEPTip
            onClick={() => setShowTip(false)}
            tip={"Drag the slider to adjust time commitment"}
          />
        )}
      </div> */}
    </div>
  );
}
