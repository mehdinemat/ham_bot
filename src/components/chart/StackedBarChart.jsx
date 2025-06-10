import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Box, Spinner, Text } from '@chakra-ui/react';
import moment from 'jalali-moment';

const StackedBarChart = ({ rawData, loading }) => {
  console.log(rawData)

  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!rawData || !chartRef.current) return;

    // Initialize chart instance once
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const dates = Object.keys(rawData);
    
const jalaliDates = dates.map(date =>
  moment(date, 'YYYY-MM-DD').locale('fa').format('jYYYY/jMM/jDD')
);
    const allHoursSet = new Set();

    dates.forEach(date => {
      const subData = rawData[date]?.sub_data || {};
      Object.keys(subData).forEach(timestamp => {
        const hour = new Date(timestamp).getUTCHours().toString().padStart(2, '0') + ':00';
        allHoursSet.add(hour);
      });
    });

    const allHours = Array.from(allHoursSet).sort();

    const series = allHours.map(hour => ({
      name: hour,
      type: 'bar',
      stack: 'مجموع',
      emphasis: { focus: 'series' },
      data: dates.map(date => {
        const subData = rawData[date]?.sub_data || {};
        const match = Object.entries(subData).find(([k]) => {
          const h = new Date(k).getUTCHours().toString().padStart(2, '0') + ':00';
          return h === hour;
        });
        return match ? match[1] : 0;
      })
    }));

    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: params => {
          const date = params[0].axisValue;
          const items = params.map(p => `<div>${p.seriesName}: ${p.value}</div>`).join('');
          const total = params.reduce((sum, p) => sum + p.value, 0);
          return `<strong>${date}</strong><br/>${items}<hr/><strong>مجموع: ${total}</strong>`;
        }
      },
      legend: { data: allHours },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', data: jalaliDates },
      yAxis: { type: 'value' },
      series
    };

    chartInstance.current.setOption(option);

    const resizeHandler = () => chartInstance.current?.resize();
    window.addEventListener('resize', resizeHandler);

    return () => {
      window.removeEventListener('resize', resizeHandler);
      chartInstance.current?.dispose();
      chartInstance.current = null;
    };
  }, [rawData]); // Only re-run when rawData changes

  return (
    <Box position="relative" w="100%" h="500px">
      {loading && <Spinner position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" />}
      <Box ref={chartRef} w="100%" h="100%" />
    </Box>
  );
};

export default StackedBarChart;
