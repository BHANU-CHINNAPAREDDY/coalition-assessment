import Header from "./components/Header";
import Patients from "./components/Patients";
import { AppContainer, GlobalStyles } from "./styledComponents";

function App() {
  return (
    <AppContainer>
      <GlobalStyles/>
      <Header/>
      <Patients/>
    </AppContainer>    
  );
}

export default App;
