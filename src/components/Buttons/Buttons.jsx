import ButtonOne from "./ButtonOne/ButtonOne";
import ButtonTwo from "./ButtonTwo/ButtonTwo";

export function ButtonPrimary(props) {
  return (
    <ButtonOne
      id={props?.id ? props.id : ''}
      fullWidth={props.fullWidth}
      disabled={props.disabled}
      title={props.title}
      font="btn-text-2"
      backgroundColor={props.backgroundColor}
      onClick={props.onClick}
      backImage={props.backImage}
      frontImage={props.frontImage}
      rounded={props.rounded}
    />
  );
}

export function ButtonPrimaryOutlined(props) {
  return (
    <ButtonOne
      id={props?.id ? props.id : ''}
      fullWidth={props.fullWidth}
      disabled={props.disabled}
      title={props.title}
      font="btn-text-2"
      backgroundColor={props.backgroundColor}
      outlined
      onClick={props.onClick}
      backImage={props.backImage}
      frontImage={props.frontImage}
      rounded={props.rounded}
      backImageLarge={props.backImageLarge}
    />
  );
}

export function ButtonSecondary(props) {
  return (
    <ButtonTwo
      id={props?.id ? props.id : ''}
      ref={props.ref}
      fullWidth={props.fullWidth}
      disabled={props.disabled}
      title={props.title}
      font="btn-text-1"
      backgroundColor={props.backgroundColor}
      onClick={props.onClick}
      backImage={props.backImage}
      frontImage={props.frontImage}
      rounded={props.rounded}
    />
  );
}

export function ButtonSecondaryOutlined(props) {
  return (
    <ButtonTwo
      id={props?.id ? props.id : ''}
      fullWidth={props.fullWidth}
      disabled={props.disabled}
      title={props.title}
      font="btn-text-1"
      backgroundColor={props.backgroundColor}
      outlined
      onClick={props.onClick}
      backImage={props.backImage}
      frontImage={props.frontImage}
      rounded={props.rounded}
      backImageLarge={props.backImageLarge}
    />
  );
}

/* 
<ButtonPrimary backgroundColor="apple-green" title="test" onClick={() => {}} />
<ButtonPrimaryOutlined backgroundColor="apple-green" title="test" onClick={() => {}} />
<ButtonSecondary title="test" onClick={() => {}} />
<ButtonSecondaryOutlined title="test" onClick={() => {}} /> 
*/
