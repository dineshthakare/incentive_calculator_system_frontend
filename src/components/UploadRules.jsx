import ApiService from "../services/api.service";
import { Alert } from "../services/notiflix.service";

const UploadRules = ({ onUploadSuccess }) => {
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await ApiService.handleUploadRules(formData);
      if (res?.status === "failure") {
        Alert.error(res?.message);
        return;
      }

      Alert.success(res?.message);
      if (onUploadSuccess) onUploadSuccess(); // notify parent
    } catch (err) {
      Alert.error(err?.message || "Rules upload failed");
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <h3 className="text-md font-semibold text-gray-800 mb-1">
        Upload Incentive Rules CSV
      </h3>
      <p className="text-sm text-gray-500 mb-3">
        Upload incentive calculation rules (CSV format)
      </p>
      <input
        type="file"
        accept=".csv"
        onChange={handleUpload}
        className="block w-full text-sm text-gray-700
                   file:mr-4 file:py-2 file:px-4
                   file:rounded file:border-0
                   file:text-sm file:font-semibold
                   file:bg-blue-50 file:text-blue-700
                   hover:file:bg-blue-100 cursor-pointer"
      />
    </div>
  );
}

export default UploadRules;
