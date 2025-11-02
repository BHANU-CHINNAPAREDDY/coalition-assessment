import styled from "styled-components";

export const PatientsListContainer = styled.div`
    background-color: #ffffff;
    border-radius: 10px;
    font-family: "Manrope";
    height: 100%;
    display: flex;
    flex-direction: column;
`
export const PatientsListHeader= styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    margin: 0px;
`
export const PatientsListHeading = styled.p`
    font-size: 20px;
    color: #072635;
    font-weight: bold;
`
export const PatientsListSearchIcon = styled.img`
    width: 15px;
    margin: 0px;
    cursor: pointer;
`
export const ListOfPatients = styled.ul`
    list-style-type: none;
    padding: 0px;
    display: flex;
    flex-direction: column;
    overflow-y: scroll;
`