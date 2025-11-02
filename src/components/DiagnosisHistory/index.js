import { AverageContainer, AverageDescription, AverageDescriptionContainer, AverageIcon, AverageNumber, AveragesContainer, Chart, ChartContainer, ChartDropdown, ChartDropdownOption, ChartHeader, ChartHeading, DiagnosisHistoryContainer, Dot, DotContainer, DotName, Heading, ObservatoryContainer, ObservatoryContainerDescription, ObservatoryContainerDetails, ObservatoryContainerImage, ObservatoryContainerName, ObservatoryContainers, ObservatoryContainerValue } from "./styledComponents"
import { Chart as ChartJS } from "chart.js/auto";
import { Line } from "react-chartjs-2";
const DiagnosisHistory =props=>{
    const diagnosisHistory = props.diagnosisHistory;

    const renderLineChart = ()=>{
        const labels = diagnosisHistory.map(eachHistory=>`${eachHistory.month.slice(0,3)}, ${eachHistory.year}`).slice(0,6).reverse()
        const systolicData = diagnosisHistory.map(eachHistory=>eachHistory.bloodPressure.systolic.value).slice(0,6).reverse()
        const diastolicData = diagnosisHistory.map(eachHistory=>eachHistory.bloodPressure.diastolic.value).slice(0,6).reverse()
        const data = {
            labels: labels,
            datasets: [
                {
                label: 'systolic',
                data: systolicData,
                borderColor: '#C26EB4',
                backgroundColor: '#C26EB4',
                pointRadius: 4,
                pointBackgroundColor: "#E66FD2",
                pointBorderColor: "#E66FD2",
                tension: 0.3
                },
                {
                label: 'diastolic',
                data: diastolicData,
                borderColor: '#7E6CAB',
                backgroundColor: '#7E6CAB',
                pointRadius: 4,
                pointBackgroundColor: "#8C6FE6",
                pointBorderColor: "#8C6FE6",
                tension: 0.3
                }
            ]
        };
        const options = {
            responsive: true,
            plugins: {
                legend: false,
                labels:{
                    color:"#072635",
                    font:{size:12}
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: { grid: { display: true, color: "#ddd" } },
            },
        };
        const averageSystolic = parseInt(systolicData.reduce((acc, curVal)=> acc+ curVal, 0)/systolicData.length);
        const averageDiastolic = parseInt(diastolicData.reduce((acc, curVal)=> acc+curVal, 0)/diastolicData.length);
        const systolicAverageIcon = averageSystolic > 120 ? "/arrowUp.svg" :'/arrowDown.svg';
        const systolicAverageDescription = averageSystolic > 120 ? "Higher than Average" :'Lower than Average';
        const diastolicAverageIcon = averageDiastolic > 80 ? "/arrowUp.svg": '/arrowDown.svg';
        const diastolicAverageDescription = averageDiastolic > 80 ? "Higher than Average" :'Lower than Average';

        return <ChartContainer>
           <Chart>
                <ChartHeader>
                    <ChartHeading>Blood Pressure</ChartHeading>
                    <ChartDropdown>
                        <ChartDropdownOption value={6}>Last 6 months</ChartDropdownOption>
                    </ChartDropdown>
                </ChartHeader>
                <Line data={data} options={options}/>
           </Chart>
           <AveragesContainer>
            <AverageContainer $systolic>
                <DotContainer>
                    <Dot $systolic/>
                    <DotName>Systolic</DotName>
                </DotContainer>
                <AverageNumber>{averageSystolic}</AverageNumber>
                <AverageDescriptionContainer>
                    <AverageIcon src={systolicAverageIcon} alt="arrow-icon"/>
                    <AverageDescription>{systolicAverageDescription}</AverageDescription>
                </AverageDescriptionContainer>
            </AverageContainer>
            <AverageContainer>
                <DotContainer>
                    <Dot $diastolic/>
                    <DotName>Diastolic</DotName>
                </DotContainer>
                <AverageNumber>{averageDiastolic}</AverageNumber>
                <AverageDescriptionContainer>
                    <AverageIcon src={diastolicAverageIcon} alt="arrow-icon"/>
                    <AverageDescription>{diastolicAverageDescription}</AverageDescription>
                </AverageDescriptionContainer>
            </AverageContainer>
           </AveragesContainer>
        </ChartContainer>
    }

    const renderObservatoryContainers = ()=>{
        const respiratoryRateData = diagnosisHistory.map(eachHistory=>eachHistory.respiratoryRate.value)
        const averageRespiratoryRate = parseInt(respiratoryRateData.reduce((acc, curVal)=>acc+curVal, 0)/respiratoryRateData.length);
        const respiratoryRateDescription = averageRespiratoryRate < 12 ? "Lower than Average" : averageRespiratoryRate >20 ? "Higher than Average": "Normal"; 
        const temperatureData = diagnosisHistory.map(eachHistory=>eachHistory.temperature.value)
        const averageTemperature = parseFloat(temperatureData.reduce((acc, curVal)=>acc+curVal, 0)/temperatureData.length).toFixed(1);
        const temperatureDescription = averageTemperature < 97 ? "Lower than Average" : averageTemperature > 99 ? "Higher than Average": "Normal";
        const heartRateData = diagnosisHistory.map(eachHistory=>eachHistory.heartRate.value)
        const averageHeartRate = parseInt(heartRateData.reduce((acc, curVal)=>acc+curVal, 0)/heartRateData.length);
        const heartRateDescription = averageHeartRate < 60 ? "Lower than Average" : averageHeartRate > 100 ? "Higher than Average": "Normal";
        return <ObservatoryContainers>
            <ObservatoryContainer $respiratoryRate>
                <ObservatoryContainerImage src="respiratory rate.svg" alt="observatory icon"/>
                <ObservatoryContainerDetails>
                    <ObservatoryContainerName>Respiratory Rate</ObservatoryContainerName>
                    <ObservatoryContainerValue>{averageRespiratoryRate} bpm</ObservatoryContainerValue>
                    <ObservatoryContainerDescription>{respiratoryRateDescription}</ObservatoryContainerDescription>
                </ObservatoryContainerDetails>
            </ObservatoryContainer>
            <ObservatoryContainer $temperature>
                <ObservatoryContainerImage src="temperature.svg" alt="observatory icon"/>
                <ObservatoryContainerDetails>
                    <ObservatoryContainerName>Temperature</ObservatoryContainerName>
                    <ObservatoryContainerValue>{averageTemperature} °F</ObservatoryContainerValue>
                    <ObservatoryContainerDescription>{temperatureDescription}</ObservatoryContainerDescription>
                </ObservatoryContainerDetails>
            </ObservatoryContainer>
            <ObservatoryContainer $heartRate>
                <ObservatoryContainerImage src="HeartBPM.svg" alt="observatory icon"/>
                <ObservatoryContainerDetails>
                    <ObservatoryContainerName>Heart Rate</ObservatoryContainerName>
                    <ObservatoryContainerValue>{averageHeartRate} bpm</ObservatoryContainerValue>
                    <ObservatoryContainerDescription>{heartRateDescription}</ObservatoryContainerDescription>
                </ObservatoryContainerDetails>
            </ObservatoryContainer>
        </ObservatoryContainers>
    }

    return(
        <DiagnosisHistoryContainer>
            <Heading>Diagnosis History</Heading>
            {renderLineChart()}
            {renderObservatoryContainers()}
        </DiagnosisHistoryContainer>
    )
}
export default DiagnosisHistory