import { useEffect } from "react";
import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import dragImage from "../../assets/images/survey/drag-image.png";
import "./ArrangeSequence.css";

export default function ArrangeSequence(props) {
  const [list, setList] = useState([]);

  useEffect(() => {
    if (!props.response && props.options) {
      let tmp = {
        id: "",
        name: "",
      };
      let tmp_arr = [];
      let values = Object.values(props.options);
      values.forEach((value, index) => {
        let tmp_obj = { ...tmp };
        tmp_obj.id = index.toString();
        tmp_obj.name = value;
        tmp_arr.push(tmp_obj);
      });
      setList(tmp_arr);
    }
  }, []);

  function handleOnDragEnd(result) {
    if (!result.destination) return;
    const items = Array.from(list);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setList(items);

    let response = [];
    items.forEach((item, index) => {
      response.push(+item.id);
    });
    props.onSubmit(response);
  }

  return (
    <div className="arrange-sequence-container">
      <DragDropContext id='drag_drop' onDragEnd={handleOnDragEnd}>
        <Droppable id='droppable' droppableId="sequence-list">
          {(provided) => (
            <ul
              id='ul_drag'
              className="arrange-sequence-list"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              {list.map(({ id, name }, index) => {
                return (
                  <Draggable id={id} key={id} draggableId={id} index={index}>
                    {(provided) => (
                      <div className="arrange-sequence-list-item-container">
                        <li
                          id='li_dragging'
                          className="arrange-sequence-list-item"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <img
                            id='image_drag'
                            src={dragImage}
                            alt="drag"
                            className="arrange-sequence-list-image"
                          />
                          <p id={`p_${name}`} className="text-1 arrange-sequence-text">{name}</p>
                        </li>
                      </div>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
