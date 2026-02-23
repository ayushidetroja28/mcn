export default function exportCSV(data) {
  let headers = ["username", "question", "question_type", "response"];
  let data1 = [];
  let starRating = ["One", "Two", "Three", "Four", "Five"];
  let emojiRating = ["Terrible", "Bad", "Okay", "Good", "Great"];
  data.forEach((response, index) => {
    let tmp_arr = [];
    response.survey_form?.forEach((question, index) => {
      let tmp = [];
      tmp.push(response.username);
      tmp.push(`Q${index + 1}:${question[`Q${index + 1}`]}`);
      tmp.push(question.question_type);

      if (question.question_type === "single_choice") {
        tmp.push(question.options[`option${question.response[0] + 1}`]);
      }
      if (question.question_type === "yes_no") {
        if (question.response[0] === 0) {
          tmp.push("yes");
        } else {
          tmp.push("no");
        }
      }
      if (question.question_type === "number_rating") {
        tmp.push(`${question.response[0] + 1}`);
      }
      if (question.question_type === "emoji_rating") {
        tmp.push(emojiRating[question.response[0]]);
      }
      if (question.question_type === "star_rating") {
        tmp.push(starRating[question.response[0]]);
      }
      if (
        question.question_type === "short_answer" ||
        question.question_type === "long_answer"
      ) {
        tmp.push(question.response);
      }
      if (question.question_type === "MCQ") {
        let options = Object.values(question.options);
        let tmp_str = "";
        options.forEach((option) => {
          tmp_str += option + " ";
        });
        tmp.push(tmp_str);
      }

      tmp_arr.push(tmp);
    });
    data1.push(...tmp_arr);
  });
  return [headers, ...data1];
}
