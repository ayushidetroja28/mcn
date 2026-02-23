import { firstCap } from "../../utils/utils";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import "./TrainingResources.css";

export default function TrainingResources({ resources }) {
  let res = resources && JSON.parse(resources || "");
  const getFileExtension = (url) => {
    // Get the last part of the URL after the last dot
    const extension = url.split('.').pop();

    // You may want to handle cases where there is no dot in the URL
    // or the URL doesn't have a valid file extension

    return extension;
  };

  const getFileNameFromUrl = (url) => {
    // Use the URL constructor to parse the URL
    const parsedUrl = new URL(url);

    const fileNameWithExtension = parsedUrl.pathname.split('/').pop();

    const fileNameWithoutExtension = fileNameWithExtension.replace(/^\w+-/, '');

    const formattedFileName = fileNameWithoutExtension.replace(/-./g, match => match.charAt(1).toUpperCase());

    const fileName = parsedUrl.pathname.split('-').pop();

    return firstCap(formattedFileName || "Dummy File");
  };

  const downloadFile = (url) => {
    // Extract the filename from the URL
    const fileName = url.substring(url.lastIndexOf('/') + 1);

    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;

    // Append the anchor element to the document
    document.body.appendChild(link);

    // Trigger a click on the anchor element
    link.click();

    // Remove the anchor element from the document
    document.body.removeChild(link);
  };

  return (
    <div className="training-resources-container">
      {res?.map((item, index) => <div className="training-resources-sub-container">
        <h1 className="text-2b">{getFileNameFromUrl(item)}</h1>
        <div className="training-resources-download-container">
          <ButtonPrimaryOutlined title="Download" backgroundColor="blue-blue" onClick={() => downloadFile(item)} />
        </div>
      </div>)}

    </div>
  );
}
