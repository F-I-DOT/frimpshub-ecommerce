const StatCard = ({ title, value }) => {
  return (
    <div
      className={`rounded-2xl shadow-lg p-6 ${
        theme === "dark" ? "bg-gray-800 text-white" : "bg-white"
      }`}
    >
      <h3 className="text-gray-500 mb-2">{title}</h3>

      <p className="text-3xl font-bold text-orange-500">{value}</p>
    </div>
  );
};

export default StatCard;
