'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, DollarSign, Users, Package, TrendingUp, Star, Eye, Heart } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export function EcommerceOverview() {
  const [ecommerceData, setEcommerceData] = useState({
    totalRevenue: 2847392,
    totalOrders: 1847,
    conversionRate: 3.2,
    averageOrderValue: 1542
  });

  const salesData = [
    { month: 'Jan', revenue: 2100000, orders: 1200, conversion: 2.8 },
    { month: 'Feb', revenue: 2300000, orders: 1350, conversion: 3.1 },
    { month: 'Mar', revenue: 2500000, orders: 1420, conversion: 3.0 },
    { month: 'Apr', revenue: 2700000, orders: 1580, conversion: 3.2 },
    { month: 'May', revenue: 2800000, orders: 1650, conversion: 3.4 },
    { month: 'Jun', revenue: 2847392, orders: 1847, conversion: 3.2 }
  ];

  const topProducts = [
    { name: 'Quantum Processor X1', price: 2500, sales: 124, revenue: 310000, rating: 4.8, views: 15420 },
    { name: 'Neural Interface Pro', price: 1800, sales: 98, revenue: 176400, rating: 4.7, views: 12800 },
    { name: 'Holographic Display', price: 3200, sales: 76, revenue: 243200, rating: 4.9, views: 11200 },
    { name: 'AI Assistant Core', price: 950, sales: 156, revenue: 148200, rating: 4.6, views: 9800 },
    { name: 'Quantum Memory Module', price: 1200, sales: 89, revenue: 106800, rating: 4.5, views: 8400 }
  ];

  const customerMetrics = [
    { label: 'New Customers', value: 2847, change: '+12%', icon: Users, color: 'text-blue-400' },
    { label: 'Returning Customers', value: 1847, change: '+8%', icon: Heart, color: 'text-red-400' },
    { label: 'Cart Abandonment', value: '68.2%', change: '-3%', icon: ShoppingCart, color: 'text-yellow-400' },
    { label: 'Customer Satisfaction', value: '94.7%', change: '+2%', icon: Star, color: 'text-green-400' }
  ];

  const kpiCards = [
    {
      label: 'Total Revenue',
      value: `$${(ecommerceData.totalRevenue / 1000000).toFixed(2)}M`,
      icon: DollarSign,
      color: 'text-green-400',
      change: '+15%'
    },
    {
      label: 'Total Orders',
      value: ecommerceData.totalOrders.toLocaleString(),
      icon: ShoppingCart,
      color: 'text-blue-400',
      change: '+22%'
    },
    {
      label: 'Conversion Rate',
      value: `${ecommerceData.conversionRate}%`,
      icon: TrendingUp,
      color: 'text-purple-400',
      change: '+0.4%'
    },
    {
      label: 'Avg Order Value',
      value: `$${ecommerceData.averageOrderValue}`,
      icon: Package,
      color: 'text-yellow-400',
      change: '+8%'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setEcommerceData(prev => ({
        totalRevenue: prev.totalRevenue + Math.floor(Math.random() * 10000),
        totalOrders: prev.totalOrders + Math.floor(Math.random() * 5),
        conversionRate: Math.max(2.5, Math.min(4.0, prev.conversionRate + (Math.random() - 0.5) * 0.1)),
        averageOrderValue: prev.averageOrderValue + Math.floor((Math.random() - 0.5) * 50)
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">E-commerce Overview</h1>
          <p className="text-text-muted mt-1">
            Sales performance, product analytics, and customer insights
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Store Active</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-bg-navy border border-primary/20 rounded-card p-6 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <card.icon className={`h-6 w-6 ${card.color}`} />
              <div className={`text-sm font-medium ${card.color}`}>
                {card.change}
              </div>
            </div>
            <div className="text-2xl font-bold text-text mb-1">{card.value}</div>
            <div className="text-sm text-text-muted">{card.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Sales Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Revenue & Orders Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-20" />
                <XAxis dataKey="month" stroke="currentColor" className="text-xs" />
                <YAxis stroke="currentColor" className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--tlgt-bg-navy)', 
                    border: '1px solid var(--tlgt-primary)',
                    borderRadius: '0.5rem',
                    color: 'var(--tlgt-text)'
                  }} 
                />
                <Line type="monotone" dataKey="revenue" stroke="#2291DD" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="orders" stroke="#8628CF" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-sm text-text-muted">Revenue</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-sm text-text-muted">Orders</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Customer Metrics</h3>
          <div className="space-y-4">
            {customerMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <metric.icon className={`h-5 w-5 ${metric.color}`} />
                  <div>
                    <div className="font-medium text-text">{metric.label}</div>
                    <div className="text-sm text-text-muted">
                      {typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}
                    </div>
                  </div>
                </div>
                <div className={`text-sm font-medium ${metric.color}`}>
                  {metric.change}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Products */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-6">Top Performing Products</h3>
        <div className="space-y-4">
          {topProducts.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg hover:bg-bg-space/70 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-royal rounded-lg flex items-center justify-center text-white font-bold">
                  {product.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-text">{product.name}</div>
                  <div className="text-sm text-text-muted">
                    ${product.price.toLocaleString()} • {product.sales} sales
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-sm font-medium text-text">${product.revenue.toLocaleString()}</div>
                  <div className="text-xs text-text-muted">Revenue</div>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-text">{product.rating}</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Eye className="h-4 w-4 text-text-muted" />
                  <span className="text-sm text-text-muted">{product.views.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Conversion Funnel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-6">Conversion Funnel</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { stage: 'Visitors', count: 10000, percentage: 100 },
              { stage: 'Product Views', count: 7500, percentage: 75 },
              { stage: 'Add to Cart', count: 3200, percentage: 32 },
              { stage: 'Checkout', count: 1800, percentage: 18 },
              { stage: 'Purchase', count: 1847, percentage: 18.5 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-20" />
              <XAxis dataKey="stage" stroke="currentColor" className="text-xs" />
              <YAxis stroke="currentColor" className="text-xs" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--tlgt-bg-navy)', 
                  border: '1px solid var(--tlgt-primary)',
                  borderRadius: '0.5rem',
                  color: 'var(--tlgt-text)'
                }} 
              />
              <Bar dataKey="count" fill="#2291DD" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}