import React from "react";
import ProfileLayout from "../../../components/ProfileLayout";
import { PageHeader } from "../../../components";
import { Container } from "react-bootstrap";
import { MdSignalCellularAlt } from "react-icons/md";
import "./Recommendations.css";
import { Avatar, ConnectionGreen, Level } from "../../../assets";

const Recommendations = () => {
  return (
    <>
      <PageHeader title="Recommendations" />

      <div className="card mt-4">
        <div className="bg-white rounded-2 shadow-sm give-rec position-relative">

          <div className="p-3 d-flex justify-content-start ">
            <div className='d-flex'>
              <div>
                <div className="d-flex justify-content-between">
                  <div className="d-flex">
                    <img
                      alt=""
                      className="rounded-5"
                      src={Avatar}
                      height="35"
                      width="35"
                    />
                    <div className="d-flex flex-column ms-3">
                      <span className="d-flex">
                        <span className="fs-14">{"Shivangi Joshi"}</span>

                        <div className="ms-2 Rectangle-Copy d-flex">
                          <img
                            alt=""
                            src={Level}
                            height="5"
                            width="7"
                          /><div className="text">
                            5
                          </div>
                        </div>
                      </span>
                      <span className="designation">{"UI Designer"} at company name</span>
                    </div>
                  </div>
                  <div>
                    <div className="d-flex">
                      <img className="my-auto me-3" alt="" src={ConnectionGreen} height={24} />
                      <div className='rec-worked'>{"Worked on same project"}</div>
                    </div>
                  </div>
                </div>
                <div className='rec-message my-3'>
                  Sangeeta was a wonderful person to work with. Her down to earth nature & warmth was un-missable. She joined us as a brand designer and then picked up the skills of a UI designer very quickly. She was able to take charge of projects independently and work through the challenges without losing sight
                </div>
                <div className="d-flex justify-content-between">
                  <span className="rec-request-date mt-auto">Received on 02 June 2023</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card mt-4">
        <div className="bg-white rounded-2 shadow-sm give-rec position-relative">

          <div className="p-3 d-flex justify-content-start ">
            <div className='d-flex'>
              <div>
                <div className="d-flex justify-content-between">
                  <div className="d-flex">
                    <img
                      alt=""
                      className="rounded-5"
                      src={Avatar}
                      height="35"
                      width="35"
                    />
                    <div className="d-flex flex-column ms-3">
                      <span className="d-flex">
                        <span className="fs-14">{"Namrata More"}</span>

                        <div className="ms-2 Rectangle-Copy d-flex">
                          <img
                            alt=""
                            src={Level}
                            height="5"
                            width="7"
                          /><div className="text">
                            5
                          </div>
                        </div>
                      </span>
                      <span className="designation">{"UI Designer"} at Exploseo Technology</span>
                    </div>
                  </div>
                  <div>
                    <div className="d-flex">
                      <img className="my-auto me-3" alt="" src={ConnectionGreen} height={24} />
                      <div className='rec-worked'>{"Worked on same project"}</div>
                    </div>
                  </div>
                </div>
                <div className='rec-message my-3'>
                  Sangeeta was a wonderful person to work with. Her down to earth nature & warmth was un-missable. She joined us as a brand designer and then picked up the skills of a UI designer very quickly. She was able to take charge of projects independently and work through the challenges without losing sight
                </div>
                <div className="d-flex justify-content-between">
                  <span className="rec-request-date mt-auto">Received on 05 March 2020</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default Recommendations;
