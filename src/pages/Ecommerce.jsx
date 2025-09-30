import { GoDot } from 'react-icons/go';
import { IoIosMore } from 'react-icons/io';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import React, { useEffect, useState } from "react";
import { MdOutlineSupervisorAccount, MdRefresh, MdWorkOutline } from 'react-icons/md';
import { BsBarChart, BsPeople, BsBriefcase } from 'react-icons/bs';
import { FiBarChart, FiUsers, FiFileText } from 'react-icons/fi';
import { HiOutlineUsers, HiOutlineDocumentText, HiOutlineBriefcase } from 'react-icons/hi';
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
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchData = async () => {
    setIsRefreshing(true);
    const token = localStorage.getItem('token');

    try {
      const [statsRes, offersRes] = await Promise.all([
        fetch('http://localhost:3000/api/dashboard/stats', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch('http://localhost:3000/api/dashboard/offers-chart', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (offersRes.ok) setOffersChart(await offersRes.json());
    } catch (error) {
      console.error(error);
    } finally {
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  useEffect(() => {
    fetchData();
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
    { 
      icon: <HiOutlineDocumentText />, 
      amount: stats.candidatures, 
      title: 'Candidatures', 
      iconColor: '#03C9D7', 
      iconBg: '#E5FAFB' 
    },
    { 
      icon: <HiOutlineBriefcase />, 
      amount: stats.offres, 
      title: 'Offres', 
      iconColor: 'rgb(0, 194, 146)', 
      iconBg: 'rgb(235, 250, 242)' 
    },
    { 
      icon: <BsPeople />, 
      amount: stats.recruteurs, 
      title: 'Recruteurs', 
      iconColor: 'rgb(255, 142, 19)', 
      iconBg: 'rgb(255, 244, 229)' 
    },
    { 
      icon: <HiOutlineUsers />, 
      amount: stats.users, 
      title: 'Utilisateurs', 
      iconColor: 'rgb(228, 106, 118)', 
      iconBg: 'rgb(255, 244, 247)' 
    },
  ];

  return (
    <div className="mt-12 px-2 md:px-10">
      {/* Header Section - Modern Style */}
      <div className="mb-10">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h1 
              className="text-4xl font-extrabold text-gray-800 pb-3 border-b-4 border-t-4 inline-block"
              style={{ borderColor: currentColor }}
            >
              Tableau de Bord
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-4 text-base">
              Vue d'ensemble de vos statistiques
            </p>
          </div>
          
          <button
            onClick={fetchData}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 whitespace-nowrap"
            style={{ 
              backgroundColor: currentColor,
              color: 'white'
            }}
          >
            <MdRefresh className={`text-xl ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Actualiser</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {earningData.map(item => (
          <div 
            key={item.title} 
            className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
          >
            <div className="flex justify-between items-start">
              <div>
                <button
                  type="button"
                  style={{ color: item.iconColor, backgroundColor: item.iconBg }}
                  className="text-3xl rounded-xl p-4 hover:drop-shadow-xl transition-all duration-200"
                >
                  {item.icon}
                </button>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-3xl font-bold">{item.amount}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{item.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="flex gap-10 flex-wrap justify-center">
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 w-full lg:w-[760px] border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-center gap-2 mb-8">
            <div>
              <p className="text-2xl font-bold">Offres Mensuelles</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Évolution des offres
              </p>
            </div>
            <DropDown 
              currentMode={currentMode} 
              months={monthsDropdown} 
              selectedMonth={selectedMonth} 
              setSelectedMonth={setSelectedMonth} 
            />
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