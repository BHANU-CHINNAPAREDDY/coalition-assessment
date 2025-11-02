import styled from "styled-components";

export const PatientItemContainer = styled.div`
    display: flex;
    gap: 8px;
    cursor: pointer;
    font-family: "Manrope";
    padding: 10px;
    background-color: ${props=>props.$active?"#D8FCF7": "transparent"};
`
export const PatientItemImage = styled.img`
    width: 40px;
`
export const PatientDetailsContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    column-gap: 3px;
`
export const PatientName = styled.p`
    color: 072635;
    font-size: 14px;
    font-weight: bold;
`
export const PatientDetails = styled.p`
    color: #707070;
    font-size: 14px;
`
export const MoreOptions = styled.img`
    width: 15px;
    margin-left: auto;
    margin-right: 15px;
` 