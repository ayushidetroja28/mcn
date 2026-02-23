import React, { useState } from 'react'
import { SDKProvider, MainRoute, SecondButton, SchedulingMeeting } from 'my-careernext-meeting-sdk';
import { Nav, NavItem, NavLink } from 'reactstrap';
const Meeting = () => {

  const [activeTab, setActiveTab] = useState(1)

  return (
    <div>
      <Nav className='cursor-pointer'>
        <NavItem>
          <NavLink
            active={activeTab === 1}
            onClick={() => {
              setActiveTab(1);
            }}
            className={`py-3 ${activeTab === 1
              ? "text-primary feedback-nav-active"
              : "text-secondary"
              }`}
          >
            <span className="ms-2">Schedule Meeting</span>
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            active={activeTab === 2}
            onClick={() => {
              setActiveTab(2);
            }}
            className={`py-3 ${activeTab === 2
              ? "text-primary feedback-nav-active"
              : "text-secondary"
              }`}
          >
            <span className="ms-2">Join Meeting</span>
          </NavLink>
        </NavItem>
      </Nav>
      <div className='mt-5'>
        {activeTab === 1 ? <>
          <SDKProvider>
            <SchedulingMeeting />
          </SDKProvider>

        </> : <>
          <SDKProvider>
            <MainRoute />
          </SDKProvider>
        </>}
      </div>
    </div>
  )
}

export default Meeting