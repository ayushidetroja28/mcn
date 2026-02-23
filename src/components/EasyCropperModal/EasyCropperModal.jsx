import { useCallback } from "react";
import { useState } from "react";
import Cropper from "react-easy-crop";
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";
import getCroppedImg from "./cropImage";
import React from "react";

const EasyCropperModal = ({
    setFieldValue,
    name,
    modal,
    toggleModal,
    setImgUrl,
    logoUrl,
}) => {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [rotation, setRotation] = useState(0);
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
    const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);
    const showCroppedImage = useCallback(async () => {
        try {
            toggleModal(!modal);
            const croppedImage = await getCroppedImg(
                logoUrl,
                croppedAreaPixels,
                rotation
            );
            setFieldValue(name, croppedImage.file);
            // setCroppedImage(croppedImage.file);
            setImgUrl(croppedImage.url);
        } catch (e) {
            console.error(e);
        }
    }, [croppedAreaPixels, rotation]);
    return (
        <div className={`theme-modal-primary primary`}>
            <Modal
                isOpen={modal}
                toggle={() => toggleModal(!modal)}
                className="modal-dialog-centered"
            >
                <ModalHeader id="crop_image_header" toggle={() => toggleModal(!modal)}>Crop Image</ModalHeader>
                <ModalBody>
                    <div
                        className="img-set"
                        style={{ minHeight: "300px", minWidth: "400px" }}
                    >
                        <Cropper
                            id="crop_image_cropper"
                            image={logoUrl}
                            crop={crop}
                            rotation={rotation}
                            zoom={zoom}
                            aspect={1 / 1}
                            onCropChange={setCrop}
                            onRotationChange={setRotation}
                            onCropComplete={onCropComplete}
                            onZoomChange={setZoom}
                        />
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" id="crop_image_submit" onClick={() => showCroppedImage()}>
                        Submit
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
};

export default EasyCropperModal;