import { Details, DetailsContainer, DetailsImage, DetailsName, DetailsValue, Name, ProfileContainer, ProfileImage, ShowMoreButton } from "./styledComponents"

const Profile = props =>{
    const {patientDetails} = props
    return <ProfileContainer>
        <ProfileImage src={patientDetails.profilePicture} alt="profile-picture"/>
        <Name>{patientDetails.name}</Name>
        <DetailsContainer>
            <DetailsImage src="/BirthIcon.png" alt="birth-icon"/>
            <Details>
                <DetailsName>Date Of Birth</DetailsName>
                <DetailsValue>{patientDetails.dateOfBirth}</DetailsValue>
            </Details>
        </DetailsContainer>
        <DetailsContainer>
            <DetailsImage src="/FemaleIcon.png" alt="gender-icon"/>
            <Details>
                <DetailsName>Gender</DetailsName>
                <DetailsValue>{patientDetails.gender}</DetailsValue>
            </Details>
        </DetailsContainer>
        <DetailsContainer>
            <DetailsImage src="/PhoneIcon.png" alt="gender-icon"/>
            <Details>
                <DetailsName>Contact Info.</DetailsName>
                <DetailsValue>{patientDetails.phoneNumber}</DetailsValue>
            </Details>
        </DetailsContainer>
        <DetailsContainer>
            <DetailsImage src="/PhoneIcon.png" alt="gender-icon"/>
            <Details>
                <DetailsName>Emergency Contacts</DetailsName>
                <DetailsValue>{patientDetails.emergencyContact}</DetailsValue>
            </Details>
        </DetailsContainer>
        <DetailsContainer>
            <DetailsImage src="/InsuranceIcon.png" alt="gender-icon"/>
            <Details>
                <DetailsName>Insurance Provider</DetailsName>
                <DetailsValue>{patientDetails.insuranceType}</DetailsValue>
            </Details>
        </DetailsContainer>
        <ShowMoreButton type="button">Show All Information</ShowMoreButton>
    </ProfileContainer>
}
export default Profile