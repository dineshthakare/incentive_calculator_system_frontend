import { useEffect, useState } from "react";
import ApiService from "../services/api.service";
import BreakdownModal from "./BreakdownModal";
import { Alert } from "../services/notiflix.service";

function ResultsTable() {
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [selectedBreakdown, setSelectedBreakdown] = useState(null);

  const limit = 10;

  const fetchResults = async (pageNo) => {
    try{
    const res = await ApiService.getResults(pageNo, limit);

    if (res?.status === "failure" || !res?.data?.items?.length) {
      setResults([]);
      setPagination(null); // hide pagination
      return;
    }

    setResults(res?.data?.items);
    setPagination(res?.data?.pagination);
    }catch(err){
      console.log('err: ', err);
      Alert.error(err?.message || "Calculation failed");
    }}

  useEffect(() => {
    fetchResults(page);
  }, [page]);

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-8">
       {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          Incentive Results
        </h3>

        <a
          href={results.length ? "http://localhost:5000/api/export/payroll" : undefined}
          className={`text-sm px-4 py-2 rounded
            ${results.length
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
          onClick={(e) => {
            if (!results.length) e.preventDefault(); 
          }}
        >
          Download Payroll CSV
        </a>
      </div>

      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Employee ID</th>
            <th className="border p-2">Total Incentive</th>
            <th className="border p-2">Breakdown</th>
            <th className="border p-2">Created At</th>
          </tr>
        </thead>

        <tbody>
          {results.length ? (
            results.map((r) => (
              <tr key={r.id} className="text-center">
                <td className="border p-2">{r.employee_id}</td>
                <td className="border p-2 font-semibold">₹ {r.total_amount}</td>
                <td className="border p-2">
                  <button
                    onClick={() => setSelectedBreakdown(r.breakdown)}
                    className="text-blue-600 underline"
                  >
                    View
                  </button>
                </td>
                <td className="border p-2">
                  {new Date(r.created_at).toLocaleString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="text-center p-4 text-gray-500">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination - only show if there is data */}
      {results.length > 0 && pagination && (
        <div className="flex justify-center items-center mt-4 gap-4">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-1 bg-gray-200 rounded disabled:opacity-30"
          >
            Prev
          </button>

          <span className="text-sm text-gray-600">
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            disabled={page === pagination.totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-1 bg-gray-200 rounded disabled:opacity-30"
          >
            Next
          </button>
        </div>
      )}

      {/* Breakdown Modal */}
      {selectedBreakdown && (
        <BreakdownModal
          breakdown={selectedBreakdown}
          onClose={() => setSelectedBreakdown(null)}
        />
      )}
    </div>
  );
}

export default ResultsTable;
