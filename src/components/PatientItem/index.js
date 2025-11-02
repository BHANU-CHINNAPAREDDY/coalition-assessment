import { MoreOptions, PatientDetails, PatientDetailsContainer, PatientItemContainer, PatientItemImage, PatientName } from "./styledComponents";

const PatientItem = (props)=>{
    const {patientDetails, isActive, changeActivePatient} = props;
    const {name, profilePicture, gender, age} = patientDetails
    const onClickUser =()=>{
        changeActivePatient(patientDetails)
    }
    return (
        <PatientItemContainer $active={isActive} onClick={onClickUser}>
            <PatientItemImage src={profilePicture} alt={name}/>
            <PatientDetailsContainer>
                <PatientName>{name}</PatientName>
                <PatientDetails>
                    {gender}, {age}
                </PatientDetails>
            </PatientDetailsContainer>
            <MoreOptions src="/three-dots.svg" alt="more-options"/>
        </PatientItemContainer>
    )
}
export default PatientItem