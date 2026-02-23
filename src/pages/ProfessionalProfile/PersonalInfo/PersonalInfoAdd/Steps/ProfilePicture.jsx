import React, { useState } from 'react';
import Card from "react-bootstrap/Card";
import * as Icon from "react-feather";
import {
    Input, Label
} from "reactstrap";
import avatar from "../../../../../assets/images/avatar1.jpg";
import EasyCropperModal from "../../../../../components/EasyCropperModal/EasyCropperModal"
import { Upload } from '../../../../../assets';

const ProfilePicture = (props) => {
    const { errors, values, setFieldValue } = props;

    const [profile, setProfile] = useState(values.profilePic || Upload);

    const [modal, setModal] = useState(null);

    const [logo, setLogo] = useState("");
    const [logoUrl, setLogoUrl] = useState(null);
    const [imgUrl, setImgUrl] = useState(null);

    const logoChange = async (files) => {
        const fileGet = files[0];
        setLogo(fileGet);
        setLogoUrl(URL.createObjectURL(files[0]));
        setModal(true);
    };


    const toggleModal = (id) => {
        if (modal !== id) {
            setModal(id);
        } else {
            setModal(null);
        }
    };

    return (
        <div style={{ marginTop: "-40px" }}>
            <div className="Polygon-Copy-4">
                <div className="Bitmap">

                    <label
                        htmlFor="profilePic"
                        className="cursor-pointer"
                    >
                        <Label className="form-Label"></Label>
                        <div className="position-relative">
                            <div
                                className="mt-2 rounded overflow-hidden"
                                style={{ height: "120px", width: "120px" }}
                            >
                                <div className="user-avatar">
                                    <Card.Img variant="top" src={typeof values?.profilePic === "string" ? profile : URL.createObjectURL(values?.profilePic)} className="avatar" />
                                </div>
                            </div>
                            <div
                                style={{
                                    height: "30px",
                                    width: "30px",
                                    top: "-11px",
                                    right: "-7px",
                                }}
                                className="position-absolute text-sm bg-pencil-dark rounded-circle bg-light d-flex justify-content-center align-items-center"
                            >
                                <Icon.PlusCircle size={16} className="text-sm" />
                            </div>
                        </div>
                        <Input
                            hidden
                            type="file"
                            name='profilePic'
                            id='profilePic'
                            accept="image/*"
                            placeholder="Select image"
                            // value={values.profilePic}
                            // onChange={(e) => {
                            //     e.preventDefault();


                            //     setFieldValue("profilePic",
                            //         e?.target?.files[0]
                            //     );
                            //     setProfile(
                            //         URL.createObjectURL(e?.target?.files[0])
                            //     );
                            // }}

                            onChange={(e) => {
                                logoChange(e.target.files);
                            }}
                        />
                    </label>
                </div>
            </div>

            {modal && (
                <EasyCropperModal
                    setFieldValue={setFieldValue}
                    name="profilePic"
                    modal={modal}
                    toggleModal={toggleModal}
                    setImgUrl={setImgUrl}
                    logoUrl={logoUrl}
                />
            )}

        </div>
    )
}

export default ProfilePicture