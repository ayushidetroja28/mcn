import React, { useState } from "react";
import { TbCalendarTime } from "react-icons/tb";
import {
  PageHeader,
  StatusCard,
} from "../../../components";

import "./Projects.scss";
import ProjectViewModal from "./ProjectViewModal";

const Projects = () => {
  const [modalShow, setModalShow] = useState(false);

  return (
    <>
      <>
        <PageHeader title="Projects" />
        <div className="pro-1">
          <StatusCard
            title="Project 1"
            subTitle="Individual Project"
            icon={<TbCalendarTime color="grey" />}
            subText="12 Jan 2020 at 01:30 PM"
            rating={4}
            status="Completed"
            onClick={() => setModalShow(true)}
          />
        </div>
        <StatusCard
          title="Project 2"
          subTitle="Group Project"
          icon={<TbCalendarTime color="grey" />}
          subText="23 Dec 2019 at 03:30 PM"
          rating={4.5}
          status="Completed"
          onClick={() => setModalShow(true)}

        />
        <StatusCard
          title="Project 3"
          subTitle="Group Project"
          icon={<TbCalendarTime color="grey" />}
          subText="23 Dec 2019 at 03:30 PM"
          rating={0}
          status="Pending"
          onClick={() => setModalShow(true)}

        />
      </>
      <ProjectViewModal show={modalShow} onHide={() => setModalShow(false)} />

    </>
  );
};

export default Projects;
