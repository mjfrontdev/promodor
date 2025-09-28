import React, { useState, useEffect } from 'react';
import { Statistics as StatsType, SessionData } from '../types/pomodoro';
import { BarChart3, Calendar, Clock, Target, TrendingUp } from 'lucide-react';

const Statistics: React.FC = () => {
  const [statistics, setStatistics] = useState<StatsType>({
    totalPomodoros: 0,
    totalWorkTime: 0,
    totalBreakTime: 0,
    averageSessionLength: 0,
    longestStreak: 0,
    currentStreak: 0,
    weeklyData: [],
    monthlyData: []
  });

  const [activePeriod, setActivePeriod] = useState<'week' | 'month'>('week');

  useEffect(() => {
    // In a real app, this would fetch from the store
    // For now, we'll use mock data
    const mockStats: StatsType = {
      totalPomodoros: 24,
      totalWorkTime: 600, // 10 hours
      totalBreakTime: 120, // 2 hours
      averageSessionLength: 25,
      longestStreak: 8,
      currentStreak: 3,
      weeklyData: generateMockWeeklyData(),
      monthlyData: generateMockMonthlyData()
    };
    setStatistics(mockStats);
  }, []);

  const generateMockWeeklyData = (): SessionData[] => {
    const data: SessionData[] = [];
    const now = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      // Random number of sessions per day (0-6)
      const sessionCount = Math.floor(Math.random() * 7);
      
      for (let j = 0; j < sessionCount; j++) {
        data.push({
          id: `session_${date.getTime()}_${j}`,
          date: date.toISOString(),
          duration: 25 * 60, // 25 minutes
          type: 'work',
          completed: true
        });
      }
    }
    
    return data;
  };

  const generateMockMonthlyData = (): SessionData[] => {
    const data: SessionData[] = [];
    const now = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      // Random number of sessions per day (0-8)
      const sessionCount = Math.floor(Math.random() * 9);
      
      for (let j = 0; j < sessionCount; j++) {
        data.push({
          id: `session_${date.getTime()}_${j}`,
          date: date.toISOString(),
          duration: 25 * 60, // 25 minutes
          type: 'work',
          completed: true
        });
      }
    }
    
    return data;
  };

  const getCurrentPeriodData = () => {
    return activePeriod === 'week' ? statistics.weeklyData : statistics.monthlyData;
  };

  const getDailyStats = () => {
    const data = getCurrentPeriodData();
    const dailyStats: { [key: string]: number } = {};
    
    data.forEach(session => {
      const date = new Date(session.date).toLocaleDateString();
      dailyStats[date] = (dailyStats[date] || 0) + 1;
    });
    
    return dailyStats;
  };

  const formatTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const dailyStats = getDailyStats();
  const maxSessions = Math.max(...Object.values(dailyStats), 1);

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-600 rounded-lg">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-persian">کل پومودوروها</p>
              <p className="text-2xl font-bold text-gray-100">{statistics.totalPomodoros}</p>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success-600 rounded-lg">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-persian">زمان کار</p>
              <p className="text-2xl font-bold text-gray-100">{formatTime(statistics.totalWorkTime)}</p>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-warning-600 rounded-lg">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-persian">رشته فعلی</p>
              <p className="text-2xl font-bold text-gray-100">{statistics.currentStreak}</p>
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-600 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-persian">بهترین رشته</p>
              <p className="text-2xl font-bold text-gray-100">{statistics.longestStreak}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-100 flex items-center font-persian">
            <BarChart3 className="w-5 h-5 mr-2" />
            نمای کلی فعالیت
          </h3>
          
          <div className="flex space-x-1 bg-gray-800 p-1 rounded-lg">
            <button
              onClick={() => setActivePeriod('week')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors font-persian ${
                activePeriod === 'week'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              هفته
            </button>
            <button
              onClick={() => setActivePeriod('month')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors font-persian ${
                activePeriod === 'month'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              ماه
            </button>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="space-y-4">
          {Object.entries(dailyStats).map(([date, sessions]) => {
            const height = (sessions / maxSessions) * 100;
            return (
              <div key={date} className="flex items-center space-x-4">
                <div className="w-20 text-sm text-gray-400">
                  {new Date(date).toLocaleDateString('en-US', { 
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric'
                  })}
                </div>
                <div className="flex-1 bg-gray-700 rounded-full h-6 relative">
                  <div
                    className="bg-primary-600 rounded-full h-6 transition-all duration-300"
                    style={{ width: `${height}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-300">
                    {sessions}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {Object.keys(dailyStats).length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No data available for the selected period</p>
          </div>
        )}
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h4 className="text-lg font-semibold text-gray-100 mb-4">Session Details</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Average Session Length</span>
              <span className="text-gray-100">{statistics.averageSessionLength} min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total Break Time</span>
              <span className="text-gray-100">{formatTime(statistics.totalBreakTime)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Sessions This {activePeriod === 'week' ? 'Week' : 'Month'}</span>
              <span className="text-gray-100">{getCurrentPeriodData().length}</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h4 className="text-lg font-semibold text-gray-100 mb-4">Productivity Insights</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Focus Ratio</span>
              <span className="text-gray-100">
                {statistics.totalWorkTime > 0 
                  ? Math.round((statistics.totalWorkTime / (statistics.totalWorkTime + statistics.totalBreakTime)) * 100)
                  : 0}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Daily Average</span>
              <span className="text-gray-100">
                {activePeriod === 'week' 
                  ? Math.round(statistics.totalPomodoros / 7)
                  : Math.round(statistics.totalPomodoros / 30)
                } pomodoros
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
