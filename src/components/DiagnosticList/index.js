import { DiagnosticListContainer, Heading, ListTable, TableBody, TableCell, TableHeader, TableRow} from "./styledComponents"

const DiagnosticList = props =>{
    const {diagnosticList} = props

    const renderDiagnosticList = (record)=>{
        return(
            <TableRow>
                <TableCell>{record.name}</TableCell>
                <TableCell>{record.description}</TableCell>
                <TableCell>{record.status}</TableCell>
            </TableRow>
        )
    }
    return <DiagnosticListContainer>
        <Heading>Diagnostic List</Heading>
        <ListTable>
            <TableHeader>
                <TableCell>Problem/Diagnosis</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Status</TableCell>
            </TableHeader>
            <TableBody>
                {
                    diagnosticList.map(eachRecord=> renderDiagnosticList(eachRecord))
                }
            </TableBody>
        </ListTable>
    </DiagnosticListContainer>
}
export default DiagnosticList