import axios from "axios";
import { useEffect, useState } from "react";
import { readFileAsync } from "../../utils/utils";
import { ButtonPrimary } from "../Buttons/Buttons";
import "./DrawDiagram.css";
import DrawDiagramModal from "./DrawDiagramModal";

export default function DrawDiagram(props) {
  const [xmlData, setXMLData] = useState(null);
  const [add, setAdd] = useState(false);
  const [modal, setModal] = useState(false);

  const [xmlURL, setXMLURL] = useState("");
  const mainData = false;

  const emptyXml = `<mxfile host="embed.diagrams.net" modified="2024-06-04T12:04:11.177Z" agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36" version="24.4.13" etag="LxyQWm205soOmQmXO-2O" type="embed">
  <diagram name="Page-1" id="0">
    <mxGraphModel dx="0" dy="0" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="850" pageHeight="1100" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`;

  useEffect(() => {
    if (props.data.response) {
      axios.get(props.data.response, null).then((res) => {
        if (res.status === 200) {
          setXMLData(res.data);
          setAdd(false);
        } else {
          setXMLData(emptyXml);
          setAdd(true);
        }
      })
    } else {
      let a = props.data.attachment;
      let attachment = JSON.parse(a);
      if (attachment?.length > 0) {
        axios.get(attachment?.[0]?.content, null).then((res) => {
          if (res.status === 200) {
            setXMLData(res.data);
            setAdd(false);
          } else {
            setXMLData(emptyXml);
            setAdd(true);
          }
        })
      } else {
        setXMLData(emptyXml);
        setAdd(true);
      }
    }
  }, [mainData])

  const handleSubmit = async (data) => {
    setModal(false);
    let recordedChunks = [];
    recordedChunks.push(data);
    setXMLData(data);
    const recordedBlob = new Blob(recordedChunks, { type: "application/xml" });
    const jsonFile = new File([recordedBlob], `diagram.xml`, {
      type: "application/xml",
    });
    const fileContent = await readFileAsync(jsonFile);
    props.handleDiagram(fileContent);
  }

  return (
    <div className="d-flex flex-column position-relative">
      <ButtonPrimary backgroundColor="blue-blue" onClick={() => setModal(true)} title={add === true ? 'Create Diagram' : 'Edit Diagram'} />

      {xmlData && (modal && <DrawDiagramModal xmlData={xmlData} setModal={setModal} show={modal} onHide={() => setModal(false)} handleSubmit={handleSubmit} />)}
    </div>
  );
}
