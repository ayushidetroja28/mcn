import moment from "moment";
import { firstCap } from "../../../utils/utils";

export default function loginReportExportCSV(data) {
  let headers = ["Sr No.", "Username", "First name", "Last name", "Tenant ID", "Last Signin", "Last Signout", "Duration", "Total Activity"];
  let data1 = [];
  data?.map((item, index) => {
    let last_sign_in = item?.last_sign_in ? moment(item?.last_sign_in || "").format('DD MMM,YYYY hh:mm:ss') : "-";
    let last_sign_out = item?.last_sign_out ? moment(item?.last_sign_out || "").format('DD MMM,YYYY hh:mm:ss') : "-";
    data1.push([index + 1, item?.username, firstCap(item?.first_name || ""), firstCap(item?.last_name || ""), item?.tenant_id || "", last_sign_in, last_sign_out, item?.duration, item?.activities_performed?.length])
  })

  return [headers, ...data1];
}
