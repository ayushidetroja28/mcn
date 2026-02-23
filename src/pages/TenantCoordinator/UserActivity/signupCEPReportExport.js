import moment from "moment";
import { firstCap } from "../../../utils/utils";

export default function signupCEPReportExportCSV(data) {
  let headers = ["Sr No.", "Username", "First name", "Last name", "Mobile", "Email", "Tenant ID", "User Created Date", "CEP Created Date", "CEP Template Name"];
  let data1 = [];
  data?.map((item, index) => {
    let user_created_at = item?.user_created_at ? moment(item?.user_created_at || "").format('DD MMM,YYYY') : "-";
    let cep_plan_created_date = item?.cep_plan_created_date ? moment(item?.cep_plan_created_date || "").format('DD MMM,YYYY') : "-";

    data1.push([index + 1, item?.username, firstCap(item?.first_name || ""), firstCap(item?.last_name || ""), item?.phone, item?.email, item?.tenant_id || "", user_created_at, cep_plan_created_date, firstCap(item?.cep_template_name || "-")])
  })

  return [headers, ...data1];
}
