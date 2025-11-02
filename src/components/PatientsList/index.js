// import { useState } from "react";
import PatientItem from "../PatientItem";
import { ListOfPatients, PatientsListContainer, PatientsListHeader, PatientsListHeading, PatientsListSearchIcon } from "./styledComponents"

const PatientsList = (props)=>{
    const {patientsList, activePatient, onChangeActivepatient} = props;
    // const [activePatient, setActivePatient] = useState(patientsList[0].name)
    const changeActivePatient = patient => onChangeActivepatient(patient)

    return (
        <PatientsListContainer>
            <PatientsListHeader>
                <PatientsListHeading>Patients</PatientsListHeading>
                <PatientsListSearchIcon src="/search-icon.png" alt="search-icon"/>
            </PatientsListHeader>
            <ListOfPatients>
                {
                    patientsList.map(eachPatient=><PatientItem key={eachPatient.name} patientDetails={eachPatient} isActive={activePatient.name === eachPatient.name} changeActivePatient={changeActivePatient}/>)
                }
            </ListOfPatients>
        </PatientsListContainer>
    )
}
export default PatientsList