
import ChemistryFormula from "./components/ChemistryFormula";
import CV from "./components/Cv";
import Done from "./components/Done";
import MathFormulas from "./components/MathFormulas";
import Minerals from "./components/Minerals";
import NestedList from "./components/NestedList";
import PeriodicTable from "./components/PeriodicTable";
import RegisterForm from "./components/RegisterForm";
import StudentForm from "./components/StudentForm";
import Things from "./components/Things";


export default function App( ){
  return(
    <>
   <Things />
  <Done />
  <ChemistryFormula />
  <MathFormulas />
  <NestedList />
  <RegisterForm />
  <StudentForm />
  <CV />
  <Minerals />
  <PeriodicTable />
  </>
  );
}