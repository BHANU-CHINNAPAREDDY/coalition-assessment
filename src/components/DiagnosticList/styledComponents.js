import styled from "styled-components";

export const DiagnosticListContainer = styled.div`
    background-color: #FFFFFF;
    border-radius: 10px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 25%;
`
export const Heading = styled.p`
    color: #072635;
    font-size: 24px;
`
export const ListTable = styled.table`
    background-color: transparent;
    height: 100%;
`
export const TableHeader = styled.th`
    background-color: #F6F7F8;
    border-radius: 20px;
    padding: 8px 15px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
`
export const TableBody = styled.tbody`
    display: flex;
    flex-direction: column;
    height: 90%;
    overflow-y: auto;
`
export const TableRow = styled.tr`
    padding: 10px 15px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
`
export const TableCell = styled.td`
    color: #072635;
    font-size: 14px;
    text-align: start;
`