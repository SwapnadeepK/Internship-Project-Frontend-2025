import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const FeeChart = ({ fees }) => {
  const data = {
    labels: ["Paid", "Pending", "Partial"],
    datasets: [
      {
        data: [fees.paid, fees.pending, fees.partiallyPaid],
        backgroundColor: ["green", "red", "orange"],
      },
    ],
  };

  return <Pie data={data} />;
};

export default FeeChart;
