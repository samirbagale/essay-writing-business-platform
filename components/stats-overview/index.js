import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const StatsOverview = ({ stats = [] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
                <p
                  className={`text-xs mt-1 ${
                    stat.subValue ? 'block' : 'hidden'
                  }`}
                  style={{ color: stat.subValueColor || 'gray' }}>
                  {stat.subValue}
                </p>
              </div>
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center ${stat.iconBgClass}`}
                style={{ backgroundColor: stat.bgColor }}>
                <span className={`font-semibold text-sm ${stat.iconClass}`}>
                  {stat.icon}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsOverview;
