import "./TrainingOutline.scss";
import Accordion from "react-bootstrap/Accordion";

export default function TrainingOutline(props) {
  return (
    <div className="training-outline-container" style={{ height: "450px", overflowY: "scroll", maxWidth: "800px" }}>
      <div className="training-outline-wrapper">
        {props.data.map((item, index) => {
          return (
            <Accordion>
              <Accordion.Item eventKey={`${0}`} key={0}>
                <Accordion.Header>
                  <p className="my-auto text-2b">{"Section" + (index + 1) + ": " + (item?.sectionTitle || "")}</p>
                </Accordion.Header>
                <Accordion.Body>
                  {(item?.subSection || []).map((data, i) =>
                    <>
                      <div className="d-flex gap-3 mt-2 ms-3" id={`${item?.key}-${index}`}>
                        <div className="w-100 d-flex justify-content-between" >
                          <h1 className={`text-2 start-training-list-item-text`}>
                            {`${i + 1}: ${data?.subSectionTitle}`}
                          </h1>
                          <h1
                            className={`text-very-tiny-bold start-training-list-item-text `}
                          >
                            {data?.duration?.split(":")?.[0] != "00" && data?.duration?.split(":")?.[0] + "hrs"} {data?.duration?.split(":")?.[1] != "00" ? data?.duration?.split(":")?.[1] + "min" : "-"}
                          </h1>
                        </div>
                      </div>

                    </>
                  )}
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>


          );
        })}
      </div>
    </div>
  );
}
