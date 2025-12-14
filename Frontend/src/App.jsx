import ReportForm from "./ReportForm";
import CsvUpload from "./CsvUpload";
import Dashboard from "./Dashboard";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>NGO Monthly Reporting System</h1>
      <ReportForm />
      <hr />
      <CsvUpload />
      <hr />
      <Dashboard />
    </div>
  );
}

export default App;
