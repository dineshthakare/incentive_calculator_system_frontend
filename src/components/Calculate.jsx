// import { useState } from "react";
// import { Alert } from "../services/notiflix.service";
// import ApiService from "../services/api.service";

import { useState } from "react";
import ApiService from "../services/api.service";
import { Alert } from "../services/notiflix.service";


const Calculate = ({ onCalculated, disabled }) => {
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    try {
      setLoading(true);
      const res = await ApiService.handleCalculate();
      if (res.status === "failure") {
        Alert.error(res.message);
        return;
      }

      Alert.success(res.message);
      if (onCalculated) onCalculated();
    } catch (err) {
      Alert.error(err.message || "Calculation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center my-8">
      <button
        onClick={handleCalculate}
        disabled={loading || disabled}
        className={`px-8 py-3 rounded-lg text-white font-semibold transition
          ${
            loading || disabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
      >
        {loading ? "Calculating..." : "Calculate Incentives"}
      </button>
    </div>
  );
}

export default Calculate;
