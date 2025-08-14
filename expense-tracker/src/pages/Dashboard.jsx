import React, { useContext, useEffect, useState } from 'react';
import { MdAccountBalanceWallet, MdAttachMoney, MdMoneyOff } from 'react-icons/md';

import Transication from '../components/Transication';
import MyDoughnutChart from '../Charts/MyDoughnutChart';
import MyBarChart from '../Charts/MyBarChart';
import MyExpense from '../components/MyExpense';
import MyIncome from '../components/MyIncome';

import InfoCard from '../Card/InfoCard';
import BarChart from '../modals/BarChart';
import { userContext } from '../context/UserProfile';
import WelcomeBanner from '../modals/WelcomeBanner';
import { DashboardAPI } from '../api/api';

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const {userdata} = useContext(userContext)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await DashboardAPI.dashboardData()
      
        setDashboardData(data);
      } catch (err) {
       
        setError("Failed to load data",err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  return (
    <div className='mt-20 '>
      <WelcomeBanner userdata={userdata}/>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-6 ">

       <InfoCard
  icon={<MdAccountBalanceWallet />}
  name="Total Balance"
  value={`$${dashboardData?.totals?.totalBalance.toLocaleString()}`}
  color="bg-gradient-to-r from-blue-500 to-indigo-600" // Matches your banner
/>

<InfoCard
  icon={<MdMoneyOff />}
  name="Total Expenses"
  value={`$${dashboardData?.totals?.totalExpense.toLocaleString()}`}
  color="bg-gradient-to-r from-red-500 to-pink-500" // Warm but modern
/>

<InfoCard
  icon={<MdAttachMoney />}
  name="Total Income"
  value={`$${dashboardData?.totals?.totalIncome.toLocaleString()}`}
  color="bg-gradient-to-r from-green-500 to-emerald-600" // Fresh, clean green
/>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6 px-6 ">
        <Transication data={dashboardData?.recentTransactions} />
        <MyDoughnutChart data={dashboardData?.totals} type="totals" />

        <MyExpense data={dashboardData?.recentExpenses} />
        <MyBarChart data={dashboardData?.last30DaysExpenses} color="text-red-600" component={<BarChart/>}/>

        <MyDoughnutChart
          data={dashboardData?.last60DaysIncome}
          type="last60DaysIncome"
        />

        <MyIncome data={dashboardData?.recentIncome} />
      </div>
    </div>
  );
}

export default Dashboard;
