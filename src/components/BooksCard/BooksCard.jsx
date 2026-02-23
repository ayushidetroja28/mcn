import { ButtonPrimary } from "../Buttons/Buttons";
import "./BooksCard.css";

export default function BooksCard(props) {
  return (
    <div className="books-card-container">
      <img id='image' src={props.image} alt="" className="books-card-image" />
      <ButtonPrimary
        id='btn_get_this_book'
        backgroundColor="blue-blue"
        title="get this book"
        fullWidth
      />
    </div>
  );
}
