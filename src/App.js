import UploadSales from "./components/UploadSales";
import UploadRules from "./components/UploadRules";
import Calculate from "./components/Calculate";
import ResultsTable from "./components/ResultsTable";
import { useState } from "react";

function App() {
  const [salesUploaded, setSalesUploaded] = useState(false);
  const [rulesUploaded, setRulesUploaded] = useState(false);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Incentive Calculator Dashboard
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Upload sales data and incentive rules to calculate payouts
          </p>
        </div>

        {/* Upload Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
           <UploadSales onUploadSuccess={() => setSalesUploaded(true)} />
          <UploadRules onUploadSuccess={() => setRulesUploaded(true)} />
        </div>

        {/* Calculate Button */}
          <Calculate
          onCalculated={() => window.location.reload()}
          disabled={!(salesUploaded && rulesUploaded)} // disable if files not uploaded
        />

        {/* Results */}
        <ResultsTable />
      </div>
    </div>
  );
}

export default App;
