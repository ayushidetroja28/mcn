import { useEffect, useRef, useState } from "react";
import { Button } from "reactstrap";
import { readFileAsync } from "../../utils/utils";
import { getSignedURLApi } from "../../services/slices/profileSlice";
import axios from "axios";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import './index.scss';

export default function TestDraw() {

  let xml = `<mxfile host="embed.diagrams.net" modified="2024-06-05T05:32:33.155Z" agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36" etag="vpVqE_jFnh-qE__LSxM-" version="24.4.13" type="embed">
  <diagram name="Page-1" id="0">
    <mxGraphModel dx="553" dy="661" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="850" pageHeight="1100" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="2" value="" style="rounded=0;whiteSpace=wrap;html=1;" parent="1" vertex="1">
          <mxGeometry x="200" y="130" width="120" height="60" as="geometry" />
        </mxCell>
        <mxCell id="3" value="" style="rounded=1;whiteSpace=wrap;html=1;" parent="1" vertex="1">
          <mxGeometry x="440" y="130" width="120" height="60" as="geometry" />
        </mxCell>
        <mxCell id="4" value="" style="whiteSpace=wrap;html=1;aspect=fixed;" parent="1" vertex="1">
          <mxGeometry x="340" y="230" width="80" height="80" as="geometry" />
        </mxCell>
        <mxCell id="5" value="" style="endArrow=classic;html=1;rounded=0;" parent="1" edge="1">
          <mxGeometry width="50" height="50" relative="1" as="geometry">
            <mxPoint x="420" y="240" as="sourcePoint" />
            <mxPoint x="470" y="190" as="targetPoint" />
          </mxGeometry>
        </mxCell>
        <mxCell id="6" value="" style="endArrow=classic;html=1;rounded=0;entryX=0.5;entryY=1;entryDx=0;entryDy=0;exitX=0;exitY=0.5;exitDx=0;exitDy=0;" parent="1" source="4" target="2" edge="1">
          <mxGeometry width="50" height="50" relative="1" as="geometry">
            <mxPoint x="260" y="330" as="sourcePoint" />
            <mxPoint x="310" y="230" as="targetPoint" />
            <Array as="points" />
          </mxGeometry>
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`

  const [data, setData] = useState();
  const [saveXML, setSaveXML] = useState();
  const [submitAnswer, setSubmitAnswer] = useState();
  const dispatch = useDispatch();

  useEffect(() => {
    const receiveMessage = (event) => {
      if (event.origin !== 'https://embed.diagrams.net') {
        return;
      }

      const iframe = document.getElementById('embed-diagram');
      console.log("---event---", JSON.parse(event.data));
      if (event.data === '{"event":"init"}') {

        iframe.contentWindow.postMessage(JSON.stringify({
          config: {
            libraries: false,
            toolbar: ['zoomIn', 'zoomOut', 'print', 'download', 'fullscreen', 'export', 'image'],
            menubar: false,
            sidebar: false
          },
          action: 'load',
          autosave: 1,
          xml: xml,
          exit: 0,
          saveAndExit: 0,
          modified: '1'
        }), '*');
      } else if (event.data === 'ready') {
        iframe.contentWindow.postMessage(JSON.stringify({
          action: 'load',
          autosave: 1,
          xml: '<mxfile><diagram name="Page-1">7Vtbc6...</diagram></mxfile>'
        }), '*');
      } else if (event.data.startsWith('{"event":"save",')) {
        let data = JSON.parse(event.data);
        // const msg = JSON.parse(event.data.substring(5));
        console.log('Diagram saved:', data.xml);
        setSaveXML(data.xml);
      } else if (event.data === 'export') {
        iframe.contentWindow.postMessage(JSON.stringify({
          action: 'export',
          format: 'png',
          scale: 1
        }), '*');
      }
    };

    window.addEventListener('message', receiveMessage);

    return () => {
      window.removeEventListener('message', receiveMessage);
    };
  }, []);

  const diagramUrl = 'https://embed.diagrams.net/?embed=1&proto=json';
  // const diagramUrl = 'https://embed.diagrams.net/?embed=1&proto=json&spin=1&ui=atlas&configure=1&libs=general';

  const clickOnSave = async () => {
    let recordedChunks = [];
    recordedChunks.push(saveXML);

    const recordedBlob = new Blob(recordedChunks, { type: "application/json" });
    const jsonFile = new File([recordedBlob], `demo.json`, {
      type: "application/json",
    });
    const fileContent = await readFileAsync(jsonFile);
    console.log("-----ssss---", fileContent);

    dispatch(
      getSignedURLApi({
        filename: jsonFile?.name || "diagram.json",
        tag: "projects",
      })
    ).then((res) => {
      let url = res?.data?.response?.generated_url;
      if (res?.data?.statusCode === 200) {
        axios
          .put(url, fileContent, {
            headers: {
              "Content-Type": "application/octet-stream",
            },
          })
          .then(() => {
            setSubmitAnswer(url.split("?")[0]);
            console.log(`File uploaded successfully to S3:`);
          })
          .catch((error) => {
            setSubmitAnswer("");
            console.error("Error uploading file to S3:", error);
          });
      }
    });
  }

  const clickOnFetchData = async () => {
    try {
      axios.get("https://s3mcnfiles.s3.amazonaws.com/projects/a042c816c5f7404e855aac2588914919-demo.json", null)
        .then((res) => {
          if (res.status === 200) {
            setData(res.data);
          }
        })
        .catch((error) => {
          toast.error(error);
          console.error("Error uploading file to S3:", error);
        });
    } catch (error) {
      toast.error(error);
    }

  }

  const iframeRef = useRef(null);

  const enterFullScreen = () => {
    if (iframeRef.current) {
      if (iframeRef.current.requestFullscreen) {
        iframeRef.current.requestFullscreen();
      } else if (iframeRef.current.mozRequestFullScreen) { /* Firefox */
        iframeRef.current.mozRequestFullScreen();
      } else if (iframeRef.current.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
        iframeRef.current.webkitRequestFullscreen();
      } else if (iframeRef.current.msRequestFullscreen) { /* IE/Edge */
        iframeRef.current.msRequestFullscreen();
      }
    }
  };

  const exitFullScreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.mozCancelFullScreen) { /* Firefox */
      document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) { /* Chrome, Safari and Opera */
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) { /* IE/Edge */
      document.msExitFullscreen();
    }
  };

  return (
    <div>
      <Button disabled={!saveXML} onClick={() => clickOnSave()}>SAVE</Button>
      <Button onClick={() => clickOnFetchData()}>Fatch</Button>
      <div className="iframe-container" ref={iframeRef}>
        <iframe
          id="embed-diagram"
          title="Diagrams.net"
          src={diagramUrl}
          style={{ width: '100%', height: '100%', border: 'none' }}
        // allowFullScreen
        ></iframe>

        <button onClick={enterFullScreen}>Go Fullscreen</button>
        <button onClick={exitFullScreen}>Exit Fullscreen</button>

      </div>

    </div>
  );
}
