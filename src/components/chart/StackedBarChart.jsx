import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Box, HStack, Spinner, Text } from '@chakra-ui/react';
import jmoment from 'jalali-moment';
import moment from 'moment-timezone';
const StackedBarChart = ({ rawData, loading }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!rawData || !chartRef.current) return;

    // Initialize chart once
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const dates = Object.keys(rawData);

    // ✅ Format with Persian weekday and Jalali date
    const jalaliDates = dates.map(date =>
      jmoment(date, 'YYYY-MM-DD')
        .locale('fa')
        .format('dddd - jYYYY/jMM/jDD')
    );

    const allHoursSet = new Set();

    dates.forEach(date => {
      const subData = rawData[date]?.sub_data || {};
      Object.keys(subData).forEach(timestamp => {
        const hour = moment(timestamp).tz("Asia/Tehran").format("HH:00");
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
          const h = moment(k).tz("Asia/Tehran").format("HH:00"); // ✅ Iran local hour
          return h === hour;
        });
        return match ? match[1] : 0;
      })
    }));

    const option = {
      tooltip: {
        trigger: 'item',
        formatter: params => {
          const hour = params.seriesName;
          const value = params.value;
          const dateIndex = params.dataIndex;
          const jalaliDate = jalaliDates[dateIndex];
          const dateKey = Object.keys(rawData)[dateIndex];

          const total = Object.values(rawData[dateKey]?.sub_data || {}).reduce((a, b) => a + b, 0);
          const percent = total > 0 ? ((value / total) * 100).toFixed(1) : 0;

          return `
    <strong>${jalaliDate}</strong><br/>
    ${hour} - ${value}<br/> (${percent}%)<br/>
    <hr/>
    <strong>مجموع: ${total}</strong>
  `;
        }
      },
      legend: { data: allHours },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: jalaliDates,
        axisLabel: {
          interval: 0,
          rotate: 45, // Optional: Rotate labels if too long
        }
      },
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
  }, [rawData]);

  return (
    <Box position="relative" w="100%" h="600px" >
      <HStack w="100%" alignItems="start" padding="20px">
        <Text fontSize="15px" fontWeight="bold">
          بی‌حجابی در روزهای هفته و ساعت شبانه‌روز
        </Text>
      </HStack>
      {loading && (
        <Spinner
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
        />
      )}
      <Box ref={chartRef} w="100%" h="500px" />
    </Box>
  );
};

export default StackedBarChart;
