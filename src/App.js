import UploadSales from "./components/UploadSales";
import UploadRules from "./components/UploadRules";
import Calculate from "./components/Calculate";
import ResultsTable from "./components/ResultsTable";

function App() {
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
          <UploadSales />
          <UploadRules />
        </div>

        {/* Calculate Button */}
        <Calculate onCalculated={() => window.location.reload()} />

        {/* Results */}
        <ResultsTable />
      </div>
    </div>
  );
}

export default App;
