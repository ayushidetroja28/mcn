import parse from "html-react-parser";
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Loader } from '../../components';
import { getSingleBlogAPI } from '../../services/slices/blogSlics';
import SignupSigninDropdown from '../LandingPage/SignupSigninDropdown';
import FooterContent from "../LandingPage/FooterContent";
import MainHeaderLinks from "../LandingPage/MainHeaderLinks";

const BlogView = () => {

    let { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [htmlString, sethtmlString] = useState('');
    const [value, setValue] = useState(null);

    useEffect(() => {
        if (id) {
            dispatch(getSingleBlogAPI({ id }))
        }
    }, [id])

    const { loading, singleBlogData } = useSelector((store) => store.blog);

    useEffect(() => {
        if (singleBlogData) {
            sethtmlString(wrapImageWithDiv(singleBlogData?.post_content));
        }
    }, [singleBlogData])

    function wrapImageWithDiv(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const images = doc.querySelectorAll('img');

        images.forEach(img => {
            const wrapperDiv = document.createElement('div');
            wrapperDiv.style.textAlign = 'center';
            wrapperDiv.style.display = 'flex';
            wrapperDiv.style.justifyContent = 'center';
            wrapperDiv.style.textAlign = 'center';
            img.parentNode.replaceChild(wrapperDiv, img);
            wrapperDiv.appendChild(img);
            // Remove invalid text-align from img
            img.style.textAlign = '';
        });

        return doc.body.innerHTML;
    }

    return (
        <div className='p-1'>
            <div className='landing-page'>
                <div className="main position-fixed top-0 top-bar" style={{ background: "#FFFFFF" }}>
                    <div className="logWrapper cursor-pointer" onClick={() => navigate("/")}>

                        <span className="myCareerNext">
                            <span className="my-text text-primary">my</span>
                            <span className="career-text text-warning">CareerNext</span>
                        </span>
                    </div>
                    <MainHeaderLinks selectedTab={5} />
                    <SignupSigninDropdown setValue={setValue} value={value} />
                </div>
            </div>
            <div className='padding-top-responsive'>
                <div className='px-5' style={{ marginTop: "100px" }}>
                    {loading && <Loader />}
                    <h1 className="header-1 project-objectives-header d-flex justify-content-center " id={'Set Content'}>
                        {singleBlogData?.post_topic}
                    </h1>
                    <div className='mt-4 div-ml-mr'>

                        {htmlString &&
                            parse(htmlString)
                        }
                    </div>
                </div>
            </div>
            <FooterContent />
        </div>
    )
}

export default BlogView