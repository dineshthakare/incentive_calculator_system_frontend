// import { useState } from "react";
// import { Alert } from "../services/notiflix.service";
// import ApiService from "../services/api.service";

// function Calculate({ onCalculated }) {
//   const [loading, setLoading] = useState(false);

//   const handleCalculate = async () => {
//   try {
//     setLoading(true);
//     const res = await ApiService.handleCalculate();
//     if (res.status === "failure") {
//       Alert.error(res.message);
//       return;
//     }

//     Alert.success(res.message);
//     onCalculated();

//   } catch (err) {
//     Alert.error("Calculation failed");
//   } finally {
//     setLoading(false);
//   }
// };



//   return (
//     <div className="flex justify-center my-8">
//       <button
//         onClick={handleCalculate}
//         disabled={loading}
//         className={`px-8 py-3 rounded-lg text-white font-semibold transition
//           ${
//             loading
//               ? "bg-gray-400 cursor-not-allowed"
//               : "bg-blue-600 hover:bg-blue-700"
//           }`}
//       >
//         {loading ? "Calculating..." : "Calculate Incentives"}
//       </button>
//     </div>
//   );
// }

// export default Calculate;


import { useState } from "react";
import { Alert } from "../services/notiflix.service";
import ApiService from "../services/api.service";

function Calculate({ onCalculated }) {
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    try {
      setLoading(true);
      const res = await ApiService.handleCalculate();
      console.log('res:1111111 ', res);

      if (res.status === "failure") {
        Alert.error(res.message);
        return;
      }

      Alert.success(res.message);
      onCalculated(); // refresh table after calculation

    } catch (err) {
      console.log('err: ', err);
      Alert.error("Calculation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center my-8">
      <button
        onClick={handleCalculate}
        disabled={loading}
        className={`px-8 py-3 rounded-lg text-white font-semibold transition
          ${
            loading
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

