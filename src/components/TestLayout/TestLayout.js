import React from "react";
import Header from "../Header";
import "./TestLayout.css";

import SidebarTest from "../Sidebar/SidebarTest";

const TestLayout = ({ children }) => {
  return (
    <div className="test-layout">
      <Header />

      <SidebarTest />

      <div className="app-main-test">{children}</div>
    </div>
  );
};

export default TestLayout;
