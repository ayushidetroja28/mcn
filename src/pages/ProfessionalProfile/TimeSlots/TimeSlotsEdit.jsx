import React, { useEffect, useState } from "react";
// import NextBtnFooter from "../NextBtnFooter";
import { format } from "date-fns";
import setHours from "date-fns/setHours";
import setMinutes from "date-fns/setMinutes";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import * as Icon from "react-feather";
import { Card, CardBody, CardTitle, Col, Nav, NavItem, NavLink, Row } from "reactstrap";
import { ButtonComponent } from "../../../components";
import { AiFillCloseCircle } from "react-icons/ai";

const TimeSlotsEdit = ({ values, handleSlotEdit }) => {
  const [selectedValue, setSelectedValue] = useState();
  const [activeSlot, setActiveSlot] = useState(0);
  const [active, setActive] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [fullSlot, setFullSlot] = useState("");
  const [min, setMin] = useState(8);
  const [max, setMax] = useState(11);

  // console.log("-----selectedValue----", selectedValue);

  useEffect(() => {
    if (values?.weekday) {
      let a = {};
      a.weekday = values?.weekday || {};
      a.weekend = values?.weekend || {};
      setSelectedValue(a);
    }
  }, [values])

  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
      setActiveSlot(0)
    }
  };

  useEffect(() => {
    if (activeSlot === 0) {
      setMin(8);
      setMax(11);
    } else if (activeSlot === 1) {
      setMin(12);
      setMax(15);
    } else if (activeSlot === 2) {
      setMin(16);
      setMax(18);
    }
  }, [activeSlot])

  const addTimeSlot = () => {
    if (active === 0 && activeSlot === 0) {
      let a = selectedValue?.weekday?.morning ? [...selectedValue.weekday.morning] : [];
      a.push(fullSlot);
      let b = { weekday: { "morning": a, "afternoon": selectedValue?.weekday?.afternoon || [], "evening": selectedValue?.weekday?.evening || [] }, weekend: selectedValue.weekend };
      setSelectedValue(b);
    } else if (active === 0 && activeSlot === 1) {
      let a = selectedValue?.weekday?.afternoon ? [...selectedValue.weekday.afternoon] : [];
      a.push(fullSlot);
      let b = { weekday: { "morning": selectedValue?.weekday?.morning || [], "afternoon": a || [], "evening": selectedValue?.weekday?.evening || [] }, weekend: selectedValue.weekend };
      setSelectedValue(b);
    } else if (active === 0 && activeSlot === 2) {
      let a = selectedValue?.weekday?.evening ? [...selectedValue.weekday.evening] : [];
      a.push(fullSlot);
      let b = { weekday: { "morning": selectedValue?.weekday?.morning || [], "afternoon": selectedValue?.weekday?.afternoon || [], "evening": a || [] }, weekend: selectedValue.weekend };
      setSelectedValue(b);
    } else if (active === 1 && activeSlot === 0) {
      let a = selectedValue?.weekend?.morning ? [...selectedValue.weekend.morning] : [];
      a.push(fullSlot);
      let b = { weekday: selectedValue?.weekday, weekend: { "morning": a || [], "afternoon": selectedValue?.weekend?.afternoon || [], "evening": selectedValue?.weekend?.evening || [] } };
      setSelectedValue(b);
    } else if (active === 1 && activeSlot === 1) {
      let a = selectedValue?.weekend?.afternoon ? [...selectedValue.weekend.afternoon] : [];
      a.push(fullSlot);
      let b = { weekday: selectedValue?.weekday, weekend: { "morning": selectedValue?.weekend?.morning || [], "afternoon": a || [], "evening": selectedValue?.weekend?.evening || [] } };
      setSelectedValue(b);
    } else if (active === 1 && activeSlot === 2) {
      let a = selectedValue?.weekend?.evening ? [...selectedValue.weekend.evening] : [];
      a.push(fullSlot);
      let b = { weekday: selectedValue?.weekday, weekend: { "morning": selectedValue?.weekend?.morning || [], "afternoon": selectedValue?.weekend?.afternoon || [], "evening": a || [] } };
      setSelectedValue(b);
    }

    setSelectedSlot("");
    setFullSlot("");
  }

  const handleChange = (date) => {
    setFullSlot(format(date, "hh:mm a") + " - " + format(new Date(date).getTime() + (30 * 60 * 1000), "hh:mm a"));
    setSelectedSlot(date);
  };

  const remove = (i, i2, index) => {
    if (i === 0 && i2 === 0) {
      let a = [...selectedValue.weekday.morning];
      a.splice(index, 1);
      let b = { weekday: { "morning": a, "afternoon": selectedValue?.weekday?.afternoon || [], "evening": selectedValue?.weekday?.evening || [] }, weekend: selectedValue.weekend };
      setSelectedValue(b);
    } else if (i === 0 && i2 === 1) {
      let a = [...selectedValue?.weekday?.afternoon];
      a.splice(index, 1);
      let b = { weekday: { "morning": selectedValue?.weekday?.morning || [], "afternoon": a || [], "evening": selectedValue?.weekday?.evening || [] }, weekend: selectedValue.weekend };
      setSelectedValue(b);
    } else if (i === 0 && i2 === 2) {
      let a = [...selectedValue?.weekday?.evening];
      a.splice(index, 1);
      let b = { weekday: { "morning": selectedValue?.weekday?.morning || [], "afternoon": selectedValue?.weekday?.afternoon || [], "evening": a || [] }, weekend: selectedValue.weekend };
      setSelectedValue(b);
    } else if (i === 1 && i2 === 0) {
      let a = [...selectedValue?.weekend?.morning];
      a.splice(index, 1);
      let b = { weekday: selectedValue?.weekday, weekend: { "morning": a || [], "afternoon": selectedValue?.weekend?.afternoon || [], "evening": selectedValue?.weekend?.evening || [] } };
      setSelectedValue(b);
    } else if (i === 1 && i2 === 1) {
      let a = [...selectedValue?.weekend?.afternoon];
      a.splice(index, 1);
      let b = { weekday: selectedValue?.weekday, weekend: { "morning": selectedValue?.weekend?.morning || [], "afternoon": a || [], "evening": selectedValue?.weekend?.evening || [] } };
      setSelectedValue(b);
    } else if (i === 1 && i2 === 2) {
      let a = [...selectedValue?.weekend?.evening];
      a.splice(index, 1);
      let b = { weekday: selectedValue?.weekday, weekend: { "morning": selectedValue?.weekend?.morning || [], "afternoon": selectedValue?.weekend?.afternoon || [], "evening": a || [] } };
      setSelectedValue(b);
    }

  }

  return (
    <>
      <div className='step-text mt-3'>STEP 1/1</div>
      <div className='step-header'>Time Slots</div>
      <div className='step-sub-header mt-1'>Choose as many of the time slots you are available.</div>
      <div className="py-2">

        <Nav className="mb-0 cursor-pointer feedback-nav">
          <NavItem>
            <NavLink
              active={active === 0}
              onClick={() => {
                toggle(0);
              }}
              className={`py-3 ${active === 0 ? "text-primary feedback-nav-active" : "text-secondary"
                }`}
            >
              <span className="ms-2">Weekday</span>
            </NavLink>
          </NavItem>

          <NavItem className="ms-3">
            <NavLink
              active={active === 1}
              onClick={() => {
                toggle(1);
              }}
              className={`py-3 ${active === 1 ? "text-primary feedback-nav-active" : "text-secondary"
                }`}
            >
              <span className="ms-2">Weekend</span>
            </NavLink>
          </NavItem>
        </Nav>
        <div className="low-hr" />
        <div className="btn-head">
          <div onClick={() => { setActiveSlot(0) }} className={`cursor-pointer interview-tabs ${activeSlot === 0 ? 'active' : ''}`}>
            <span>Morning</span>
          </div>
          <div onClick={() => setActiveSlot(1)} className={`cursor-pointer interview-tabs ${activeSlot === 1 ? 'active' : ''}`}>
            <span>Afternoon</span>
          </div>
          <div onClick={() => setActiveSlot(2)} className={`cursor-pointer interview-tabs ${activeSlot === 2 ? 'active' : ''}`}>
            <span>Evening</span>
          </div>
        </div>

        <Card className="">
          <CardTitle>
            <div className="pt-3 pb-1 px-3 date-picker-input">
              <Row>
                <Col md="6">
                  <DatePicker
                    name="timeSlots"
                    selected={selectedSlot}
                    onChange={(date, e) => {
                      handleChange(date)
                    }}
                    placeholderText="Select time slot"
                    showTimeSelect
                    showTimeSelectOnly
                    timeIntervals={30}
                    timeFormat="HH:mm"
                    dateFormat="hh:mm aa"
                    minDate={new Date()}
                    minTime={setHours(setMinutes(new Date(), 0), min)}
                    maxTime={setHours(setMinutes(new Date(), 45), max)}
                  />
                </Col>
                <Col md="6">
                  <div className="d-flex justify-content-end align-items-end">
                    <ButtonComponent
                      disabled={!selectedSlot}
                      type="button"
                      name="Add Slot"
                      size="sm"
                      onClick={() => addTimeSlot()}
                    />
                  </div>
                </Col>
              </Row>

            </div>
          </CardTitle>
          <hr />
          <CardBody>
            {active === 0 ? (
              activeSlot === 0 ? (selectedValue?.weekday?.morning?.map((item, index) => <div key={index} className="seleted-time me-2">{item}
                <span onClick={() => remove(0, 0, index)}><AiFillCloseCircle /></span>
              </div>)) : activeSlot === 1 ? (selectedValue?.weekday?.afternoon?.map((item, index) => <div key={index} className="seleted-time me-2">{item}
                <span onClick={() => remove(0, 1, index)}><AiFillCloseCircle /></span>
              </div>)) : (selectedValue?.weekday?.evening?.map((item, index) => <div key={index} className="seleted-time me-2">{item}
                <span onClick={() => remove(0, 2, index)}><AiFillCloseCircle /></span>
              </div>))
            ) : (
              activeSlot === 0 ? (selectedValue?.weekend?.morning?.map((item, index) => <div key={index} className="seleted-time me-2">{item}
                <span onClick={() => remove(1, 0, index)}><AiFillCloseCircle /></span>
              </div>)) : activeSlot === 1 ? (selectedValue?.weekend?.afternoon?.map((item, index) => <div key={index} className="seleted-time me-2">{item}
                <span onClick={() => remove(1, 1, index)}><AiFillCloseCircle /></span>
              </div>)) : (selectedValue?.weekend?.evening?.map((item, index) => <div key={index} className="seleted-time me-2">{item}
                <span onClick={() => remove(1, 2, index)}><AiFillCloseCircle /></span>
              </div>))
            )}
          </CardBody>
        </Card>
      </div>

      <div className="profile-bottom">
        <div className="fixed-bottom">
          <div className="py-3 px-5">
            <hr className="w-100 my-4" />
            <div className="d-flex justify-content-between send-request-btn">
              <ButtonComponent
                // disabled={disabled}
                onClick={() => { handleSlotEdit(selectedValue) }}
                type="submit"
                className={`rounded-1 px-3 py-2 enable`}
                name={"NEXT"}
                iconFront={<Icon.ArrowRight className="ficon ms-5" size={16} />}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TimeSlotsEdit;
