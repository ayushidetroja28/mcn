import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getCandidateProfileAPI } from '../../../services/slices/authSlice';
import PersonalInfoView from './PersonalInfoView';
import SoftSkillsView from './SoftSkillsView';
import TechnicalSkillsView from './TechnicalSkillsView';
import ExperienceView from './ExperienceView';
import AwardsList from './AwardsList';
import PatentsList from './PatentsList';
import { getCandidateJobProfileAPI } from '../../../services/slices/jobSlice';
import EducationList from './EducationList';
import SocialLinksView from './SocialLinksView';
import { ButtonComponent } from '../../../components';

const MatchCandidateProfile = () => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const { candidateProfileData } = useSelector((state) => state.auth);
    const { loading, getCandidateJobProfileData } = useSelector((state) => state.job);
    const navigate = useNavigate();
    useEffect(() => {
        dispatch(getCandidateProfileAPI({ candidate_ids: [Number(id)] }))
        dispatch(getCandidateJobProfileAPI({ id: Number(id) }))
    }, [id])


    return (
        <div style={{ marginBottom: "3rem" }}>
            {/* <div className='d-flex justify-content-between'>
                <div></div>
                <ButtonComponent name="Activity" onClick={() => navigate(`/my_jobs/match_candidate/user_activity/${id}`)} />
            </div> */}
            {getCandidateJobProfileData && <div className='px-3 pb-2'>
                <PersonalInfoView data={getCandidateJobProfileData?.personal_details} />
                {getCandidateJobProfileData?.softskills?.softskills && <SoftSkillsView data={getCandidateJobProfileData?.softskills?.softskills} />}
                {getCandidateJobProfileData?.technical_skills?.skill && <TechnicalSkillsView data={getCandidateJobProfileData?.technical_skills} />}
                {getCandidateJobProfileData?.experience_details?.work_details && <ExperienceView data={getCandidateJobProfileData?.experience_details?.work_details || []} />}
                {getCandidateJobProfileData?.achievements?.awards && <AwardsList data={getCandidateJobProfileData?.achievements?.awards || ""} />}
                {getCandidateJobProfileData?.achievements?.patents && <PatentsList data={getCandidateJobProfileData?.achievements?.patents || ""} />}
                {getCandidateJobProfileData?.educational_details && <EducationList data={getCandidateJobProfileData?.educational_details || []} />}
                {getCandidateJobProfileData?.external_links && <SocialLinksView data={getCandidateJobProfileData?.external_links || []} />}

            </div>}
        </div>
    )
}

export default MatchCandidateProfile