import { DownloadIcon, Heading, LabResultsContainer, ResultContainer, ResultName, ResultsContainer } from "./styledComponents"

const LabResults = props =>{
    const {labResults} = props
    console.log(labResults)

    const renderLabResult = (labResult)=>{
        return(
            <ResultContainer>
                <ResultName>{labResult}</ResultName>
                <DownloadIcon src="/downloadIcon.png" alt="download-icon"/>
            </ResultContainer>
        )
    }
    return <LabResultsContainer>
        <Heading>Lab Results</Heading>
        <ResultsContainer>
            {labResults.map(eachResult=> renderLabResult(eachResult))}
        </ResultsContainer>
    </LabResultsContainer>
}
export default LabResults