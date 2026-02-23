import {
  ContentState,
  convertToRaw,
  EditorState
} from "draft-js";
import draftToHtml from "draftjs-to-html";
import htmlToDraft from "html-to-draftjs";
import { useEffect, useState } from "react";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";

export default function TextEditorBlog({
  oldText,
  setText,
}) {

  const [editorState, setEditorState] = useState(EditorState.createEmpty());
  const [contentState, setContentState] = useState("");

  // const onEditorStateChange = function (editorState) {
  //   setEditorState(editorState);
  //   let text = draftToHtml(
  //     convertToRaw(editorState.getCurrentContent())
  //   ).toString();
  //   setText(text);
  // };
  useEffect(() => {
    if (oldText) {
      const contentBlock = htmlToDraft(oldText);
      if (contentBlock) {
        const contentState = ContentState.createFromBlockArray(contentBlock.contentBlocks);
        setEditorState(EditorState.createWithContent(contentState));
      }
    }
  }, [oldText]);

  // Handle editor changes
  const onEditorStateChange = (newEditorState) => {
    setEditorState(newEditorState);

    // Convert editor content to HTML
    const htmlContent = draftToHtml(convertToRaw(newEditorState.getCurrentContent()));
    // onChange(htmlContent); // Notify parent component

    setText(htmlContent);
  };



  // useEffect(() => {
  //   onChange(text);
  // }, [text]);


  return (
    <>
      <Editor
        id={`blog content`}
        contentState={contentState}
        editorState={editorState}
        toolbarClassName="toolbarClassName"
        wrapperClassName="wrapperClassName"
        editorClassName="editorClassName"
        onEditorStateChange={onEditorStateChange}
      />
    </>
  );
}
