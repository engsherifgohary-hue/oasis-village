import React from 'react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, color = 'blue', subtitle, isLink, linkTo }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
  };

  const CardWrapper = isLink && linkTo ? Link : 'div';
  const wrapperProps = isLink && linkTo ? { to: linkTo } : {};

  return (
    <CardWrapper {...wrapperProps} className={`bg-white rounded-xl p-5 shadow-sm border-2 ${colorClasses[color]?.split(' ')[2] || 'border-gray-200'} hover:shadow-md transition cursor-pointer`}>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
        {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
      </div>
    </CardWrapper>
  );
};

export default StatCard;