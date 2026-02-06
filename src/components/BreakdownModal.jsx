function BreakdownModal({ breakdown, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-3/4 max-w-2xl">
        <h4 className="text-lg font-semibold mb-4">
          Incentive Breakdown
        </h4>

        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Vehicle Type</th>
              <th className="border p-2">Units</th>
              <th className="border p-2">Rule ID</th>
              <th className="border p-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {breakdown.map((b, idx) => (
              <tr key={idx} className="text-center">
                <td className="border p-2">{b.vehicleType}</td>
                <td className="border p-2">{b.units}</td>
                <td className="border p-2">{b.ruleId}</td>
                <td className="border p-2 font-semibold">
                  ₹ {b.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-right mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default BreakdownModal;
