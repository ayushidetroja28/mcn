import "./Header.styles.scss";

const VideoHeader = () => {



  return (
    <>
      <div className="header-div" style={{ position: "fixed", top: "0px" }}>
        <div className="header d-flex flex-wrap align-items-center">
          <div className="header-left d-flex">
            {/* <div className="header-open-icon">
              <img
                className="my-auto ms-2 cursor-pointer"
                src={Menu}
                height={28}
                onClick={() => setShow(true)}
              />
            </div> */}
            <div className="logo cursor-pointer" >
              <span className="text-white heading" id="header_mycareernext">
                my<span className="text-warning">CareerNext</span>
              </span>
            </div>

          </div>

          <div className="header-right">
            <div className="d-flex justify-content-end align-items-end">


            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoHeader;
