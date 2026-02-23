import React from "react";
import { TbCalendarTime } from "react-icons/tb";
import {
  PageHeader,
  StatusCard,
} from "../../../components";
import { useState } from "react";

import "./Assignments.css";
import AssignmentViewModal from "./AssignmentViewModal";

const Assignments = () => {
  const [modalShow, setModalShow] = useState(false);

  return (
    <>
      <>
        <PageHeader title="Assignments" />
        <div >
          <StatusCard
            title="Assignment 1"
            icon={<TbCalendarTime color="grey" />}
            subText="12 Jan 2020 at 01:30 PM"
            rating={4}
            status="Completed"
            onClick={() => setModalShow(true)}
          />
        </div>
        <StatusCard
          title="Assignment 2"
          icon={<TbCalendarTime color="grey" />}
          subText="23 Dec 2019 at 03:30 PM"
          rating={4.5}
          status="Completed"
          onClick={() => setModalShow(true)}

        />
        <StatusCard
          title="Assignment 3"
          icon={<TbCalendarTime color="grey" />}
          subText="23 Dec 2019 at 03:30 PM"
          rating={0}
          status="Pending"
          onClick={() => setModalShow(true)}

        />
      </>
      <AssignmentViewModal show={modalShow} onHide={() => setModalShow(false)} />

    </>
  );
};

export default Assignments;
