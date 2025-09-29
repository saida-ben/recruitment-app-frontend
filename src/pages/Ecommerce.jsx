import { GoDot } from 'react-icons/go';
import { IoIosMore } from 'react-icons/io';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import React, { useEffect, useState } from "react";
import { MdOutlineSupervisorAccount } from 'react-icons/md';
import { BsBarChart } from 'react-icons/bs';
import { FiBarChart } from 'react-icons/fi';
import { Stacked, Pie, Button, LineChart, SparkLine } from '../components';
import { 
  medicalproBranding, recentTransactions, weeklyStats, 
  SparklineAreaData, ecomPieChartData 
} from '../data/dummy';
import { useStateContext } from '../contexts/ContextProvider';
import product9 from '../data/product9.jpg';

const DropDown = ({ currentMode, months, selectedMonth, setSelectedMonth }) => (
  <div className="w-28 border-1 border-color px-2 py-1 rounded-md">
    <DropDownListComponent
      id="time"
      fields={{ text: 'Time', value: 'Id' }}
      style={{ border: 'none', color: currentMode === 'Dark' ? 'white' : 'black' }}
      value={selectedMonth}
      dataSource={months}
      popupHeight="220px"
      popupWidth="120px"
      change={(e) => setSelectedMonth(e.value)}
    />
  </div>
);

const Ecommerce = () => {
  const { currentColor, currentMode } = useStateContext();

  const [stats, setStats] = useState({
    candidatures: 0,
    offres: 0,
    users: 0,
    recruteurs: 0,
  });
  const [offersChart, setOffersChart] = useState([]);
  const [monthsDropdown, setMonthsDropdown] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(null);

  // Fetch stats & offers chart
  useEffect(() => {
    const token = localStorage.getItem('token');

    const fetchStats = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/dashboard/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) setStats(await res.json());
      } catch (error) { console.error(error); }
    };

    const fetchOffersChart = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/dashboard/offers-chart', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) setOffersChart(await res.json());
      } catch (error) { console.error(error); }
    };

    fetchStats();
    fetchOffersChart();
  }, []);

  // Build months dropdown
  useEffect(() => {
    if (offersChart.length > 0) {
      const uniqueMonths = Array.from(
        new Set(offersChart.map(item => {
          const date = new Date(item.date);
          return `${date.getMonth()}-${date.getFullYear()}`;
        }))
      ).map(str => {
        const [month, year] = str.split('-');
        return {
          Id: parseInt(month),
          Time: `${new Date(0, parseInt(month)).toLocaleString('default', { month: 'long' })} ${year}`
        };
      });
      setMonthsDropdown(uniqueMonths);
      if (uniqueMonths.length > 0 && selectedMonth === null) setSelectedMonth(uniqueMonths[0].Id);
    }
  }, [offersChart, selectedMonth]);

  // Filter offers for LineChart
  const filteredOffres = selectedMonth !== null
    ? offersChart.filter(item => new Date(item.date).getMonth() === selectedMonth)
    : offersChart;

  const earningData = [
    { icon: <MdOutlineSupervisorAccount />, amount: stats.candidatures, title: 'candidatures', iconColor: 'rgb(228, 106, 118)', iconBg: 'rgb(255, 244, 229)' },
    { icon: <FiBarChart />, amount: stats.offres, title: 'offres', iconColor: '#03C9D7', iconBg: '#E5FAFB' },
    { icon: <MdOutlineSupervisorAccount />, amount: stats.recruteurs, title: 'recruteurs', iconColor: 'rgb(255, 244, 229)', iconBg: 'rgb(254, 201, 15)' },
    { icon: <MdOutlineSupervisorAccount />, amount: stats.users, title: 'users', iconColor: 'rgb(228, 106, 118)', iconBg: 'rgb(255, 244, 229)' },
  ];

  return (
    <div className="mt-20">
      {/* Stats Cards */}
      <div className="flex flex-wrap justify-center">
        {earningData.map(item => (
          <div key={item.title} className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg md:w-56 h-44 p-4 pt-9 rounded-2xl m-3">
            <button
              type="button"
              style={{ color: item.iconColor, backgroundColor: item.iconBg }}
              className="text-2xl opacity-0.9 rounded-full p-4 hover:drop-shadow-xl"
            >
              {item.icon}
            </button>
            <p className="mt-3 text-lg font-semibold">{item.amount}</p>
            <p className="text-sm text-gray-400 mt-1">{item.title}</p>
          </div>
        ))}
      </div>


      {/* Recent Transactions & Sales Overview */}
      <div className="flex gap-10 flex-wrap justify-center mt-10">

        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg p-6 rounded-2xl md:w-760">
          <div className="flex justify-between items-center gap-2 mb-10">
            <p className="text-xl font-semibold">Offres Mensuelles</p>
            <DropDown currentMode={currentMode} months={monthsDropdown} selectedMonth={selectedMonth} setSelectedMonth={setSelectedMonth} />
          </div>
          <div className="md:w-full overflow-auto">
            <LineChart data={filteredOffres} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ecommerce;
