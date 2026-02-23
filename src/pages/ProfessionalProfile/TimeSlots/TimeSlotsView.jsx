import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ButtonComponent } from "../../../components";
import CardContent from "../../../components/CardContent";
import PageHeader from "../../../components/PageHeader";
import { navPaths } from "../../../constants/paths";
// import NextBtnFooter from "../NextBtnFooter";
import "react-datepicker/dist/react-datepicker.css";
import { AiFillCloseCircle } from "react-icons/ai";
import { Card, CardBody, CardTitle, Nav, NavItem, NavLink } from "reactstrap";

const TimeSlotsView = ({ data }) => {

  const [activeSlot, setActiveSlot] = useState(0);
  const [active, setActive] = useState(0);

  const toggle = (tab) => {
    if (active !== tab) {
      setActive(tab);
      setActiveSlot(0)
    }
  };

  const navigate = useNavigate();

  const goToEdit = () => {
    navigate(navPaths.PROFESSIONAL_TIME_SLOT_EDIT);
  };
  return (
    <>
      <PageHeader title="Time Slots" />
      <CardContent title="Selected Time Slots">
        <ButtonComponent
          type="button"
          name="EDIT"
          size="sm"
          variant="outline-primary"
          className="edit-button"
          onClick={goToEdit}
        />
        <div className="">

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
            <CardBody>
              {active === 0 ? (
                activeSlot === 0 ? (data?.weekday?.morning?.map((item, index) => <div key={index} className="seleted-time me-2">{item}</div>)) : activeSlot === 1 ? (data?.weekday?.afternoon?.map((item, index) => <div key={index} className="seleted-time me-2">{item}</div>)) : (data?.weekday?.evening?.map((item, index) => <div key={index} className="seleted-time me-2">{item}</div>))
              ) : (
                activeSlot === 0 ? (data?.weekend?.morning?.map((item, index) => <div key={index} className="seleted-time me-2">{item}</div>)) : activeSlot === 1 ? (data?.weekend?.afternoon?.map((item, index) => <div key={index} className="seleted-time me-2">{item}</div>)) : (data?.weekend?.evening?.map((item, index) => <div key={index} className="seleted-time me-2">{item}</div>))
              )}
            </CardBody>
          </Card>
        </div>
      </CardContent>
    </>
  );
};

export default TimeSlotsView;
