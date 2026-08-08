import { useState, useEffect } from 'react';
import axios from 'axios';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

function App() {
  const [cryptoData, setCryptoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [prices, setPrices] = useState({});

  // Fetch Data from CoinGecko API
  const fetchData = async () => {
    try {
      const response = await axios.get(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true'
      );
      setCryptoData(response.data);
      setPrices(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  // Prepare Chart Data (Simulated historical data for demo since API doesn't give history in simple endpoint)
  // In a real app, you'd fetch history from /coins/{id}/market_chart
  const chartData = {
    labels: ['10s ago', '20s ago', '30s ago', '40s ago', '50s ago', 'Now'],
    datasets: [
      {
        label: 'Bitcoin (BTC)',
        data: Object.keys(prices).length ? [prices['bitcoin']?.usd || 0, prices['bitcoin']?.usd || 0, prices['bitcoin']?.usd || 0, prices['bitcoin']?.usd || 0, prices['bitcoin']?.usd || 0, prices['bitcoin']?.usd || 0] : [],
        borderColor: '#f7931a',
        backgroundColor: 'rgba(247, 147, 26, 0.5)',
        tension: 0.4,
      },
      {
        label: 'Ethereum (ETH)',
        data: Object.keys(prices).length ? [prices['ethereum']?.usd || 0, prices['ethereum']?.usd || 0, prices['ethereum']?.usd || 0, prices['ethereum']?.usd || 0, prices['ethereum']?.usd || 0, prices['ethereum']?.usd || 0] : [],
        borderColor: '#627eea',
        backgroundColor: 'rgba(98, 126, 234, 0.5)',
        tension: 0.4,
      },
    ],
  };

  const pieData = {
    labels: ['BTC', 'ETH', 'SOL'],
    datasets: [
      {
        data: [
          prices['bitcoin']?.usd || 0,
          prices['ethereum']?.usd || 0,
          prices['solana']?.usd || 0
        ],
        backgroundColor: ['#f7931a', '#627eea', '#14f195'],
        hoverOffset: 4,
      },
    ],
  };

  if (loading) return <div className="loading">Loading Live Data...</div>;

  return (
    <div className="dashboard">
      <header>
        <h1>🚀 Crypto Live Dashboard</h1>
        <p>Real-time prices updated every 10s</p>
      </header>

      {/* Price Cards */}
      <div className="cards">
        {Object.entries(prices).map(([coin, data]) => (
          <div key={coin} className="card">
            <h3>{coin.toUpperCase()}</h3>
            <p className="price">${data.usd.toLocaleString()}</p>
            <span className={`change ${data.usd_24h_change >= 0 ? 'up' : 'down'}`}>
              {data.usd_24h_change.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-container">
        <div className="chart-box">
          <h2>Price Trend (Simulated)</h2>
          <Line data={chartData} options={{ responsive: true }} />
        </div>
        <div className="chart-box">
          <h2>Market Share (Current Prices)</h2>
          <Doughnut data={pieData} />
        </div>
      </div>
      
      <footer>
        <p>Built with React, Chart.js & CoinGecko API</p>
      </footer>
    </div>
  );
}

export default App;
