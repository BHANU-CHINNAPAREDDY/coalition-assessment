import { useEffect, useState } from "react"
import { ThreeDots } from "react-loader-spinner"
import { LoadingViewContainer, MiddleFrameContainer, PatientsListContainer, PatientsPageContainer, RightSideBar, SuccessViewContainer } from "./styledComponents"
import PatientsList from "../PatientsList"
import DiagnosisHistory from "../DiagnosisHistory"
import DiagnosticList from "../DiagnosticList"
import Profile from "../Profile"
import LabResults from "../LabResults"

const apiStatusConstants = {
    initial: "INITIAL",
    inProgress: "IN_PROGRESS",
    success: "SUCCESS",
    failure: "FAILURE"
}

const Patients =()=>{
    const [patientsList, setPatientsList] = useState([])
    const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
    const [activePatient, setActivePatient] = useState("");
    const onChangeActivepatient = patientDetails => setActivePatient(patientDetails);

    const getPatientsList = async()=>{
        setApiStatus(apiStatusConstants.inProgress)

        const username = "coalition"
        const password = "skills-test"
        const token = btoa(`${username}:${password}`)
        const apiUrl = `https://fedskillstest.coalitiontechnologies.workers.dev`;
        const options={
            method:"GET",
            headers:{
                Authorization: `Basic ${token}`
            }
        }
        try{
            const response = await fetch(apiUrl, options);
            const responseData = await response.json();
            if(response.ok){
                const updatedPatientsList = responseData.map(eachPatient=>({
                    age:eachPatient.age,
                    dateOfBirth: eachPatient.date_of_birth,
                    diagnosisHistory: eachPatient.diagnosis_history.map(eachHistory=>({
                        bloodPressure: eachHistory.blood_pressure,
                        heartRate: eachHistory.heart_rate,
                        month: eachHistory.month,
                        respiratoryRate: eachHistory.respiratory_rate,
                        temperature: eachHistory.temperature,
                        year: eachHistory.year
                    })),
                    diagnosticList: eachPatient.diagnostic_list,
                    emergencyContact: eachPatient.emergency_contact,
                    gender: eachPatient.gender,
                    insuranceType: eachPatient.insurance_type,
                    labResults: eachPatient.lab_results,
                    name: eachPatient.name,
                    phoneNumber: eachPatient.phone_number,
                    profilePicture: eachPatient.profile_picture
                }))
                setPatientsList(updatedPatientsList)
                setActivePatient(updatedPatientsList[0])
                setApiStatus(apiStatusConstants.success)
            }
            else{
                setApiStatus(apiStatusConstants.failure)
                setPatientsList([])
            }
            
        }catch(error){
            setApiStatus(apiStatusConstants.failure)
            setPatientsList([])
        }
    }

    useEffect(()=>{
        getPatientsList()
    },[])

    const renderLoadingView =()=>(
        <LoadingViewContainer>
            <ThreeDots
                width={50}
                height={50}
                color="#01F0D0"
            />
        </LoadingViewContainer>
    )

    const renderSuccessView =()=>{
        return(
            <SuccessViewContainer>
                <PatientsListContainer>
                    <PatientsList patientsList = {patientsList} activePatient={activePatient} onChangeActivepatient={onChangeActivepatient}/>
                </PatientsListContainer>
                <MiddleFrameContainer>
                    <DiagnosisHistory diagnosisHistory={activePatient.diagnosisHistory}/>
                    <DiagnosticList diagnosticList={activePatient.diagnosticList}/>
                </MiddleFrameContainer>
                <RightSideBar>
                    <Profile patientDetails ={activePatient}/>
                    <LabResults labResults={activePatient.labResults}/>
                </RightSideBar>
            </SuccessViewContainer>
        )
    }

    const renderView = ()=>{
        switch(apiStatus){
            case apiStatusConstants.inProgress:
                return renderLoadingView();
            case apiStatusConstants.success:
                return renderSuccessView();
            default:
                return null;
        }
    }
    return(
        <PatientsPageContainer>
            {renderView()}
        </PatientsPageContainer>
    )
}

export default Patients