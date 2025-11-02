import styled from "styled-components";

export const DiagnosisHistoryContainer = styled.div`
    background-color: #FFFFFF;
    border-radius: 10px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 75%;
`
export const Heading = styled.p`
    color: #072635;
    font-size: 24px;
`
export const ChartContainer = styled.div`
    background-color: #F4F0FE;
    padding: 10px;
    border-radius: 10px;
    display: flex;
    align-items: start;
    gap: 10px;
    width: 100%;
`
export const Chart= styled.div`
    display: flex;
    flex-direction: column;
    width: 50%;
`
export const ChartHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
`
export const ChartHeading = styled.p`
    color: #072635;
    font-size: 18px;
`
export const ChartDropdown = styled.select`
    color: #072635;
    font-size: 14px;
    outline: none;
    border: none;
    background-color: transparent;
`
export const ChartDropdownOption = styled.option`
    background-color: inherit;
    font-family: "Manrope";
`

export const AveragesContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap:10px;
    padding: 10px;
    height: 20%;
`
export const AverageContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-bottom:${props=>props.$systolic? "1px solid #072635": ""};
    padding-bottom: 5px;
`
export const DotContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 5px;
`
export const Dot = styled.p`
    background-color: ${props=> props.$systolic? "#E66FD2": "#8C6FE6"};
    width: 10px;
    height: 10px;
    border-radius: 50%;
`
export const DotName = styled.p`
    color: #072635;
    font-size: 14px;
`
export const AverageNumber = styled.p`
    color: #072635;
    font-size: 22px;
`
export const AverageDescriptionContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`
export const AverageIcon = styled.img`
    width: 10px;
`
export const AverageDescription = styled.p`
    color: #072635;
    font-size: 14px;
`
export const ObservatoryContainers = styled.div`
    display: flex;
    gap: 10px;
`
export const ObservatoryContainer = styled.div`
    background-color: ${props=> props.$respiratoryRate? "#E0F3FA": props.$temperature ? "#FFE6E9": "#FFE6F1"};
    padding: 15px;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex-grow: 1;
`
export const ObservatoryContainerImage = styled.img`
    width: 50px;
`
export const ObservatoryContainerDetails = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`
export const ObservatoryContainerName = styled.p`
    font-size: 16px;
    color: #072635;
`
export const ObservatoryContainerValue = styled.p`
    font-size: 30px;
    color: #072635;
    font-weight: bold;
`
export const ObservatoryContainerDescription = styled.p`
    color: #072635;
    font-size: 14px;
`