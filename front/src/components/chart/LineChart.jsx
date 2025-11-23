import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Box, HStack, Text, VStack } from '@chakra-ui/react';
import moment from 'jalali-moment';

const LineChart = ({ rawData, title, devide = false }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!rawData || !chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    // Dates sorted
    const dates = Object.keys(rawData).sort();

    // Convert dates to Jalali format for xAxis labels
    const jalaliDates = dates.map(date =>
      moment(date)           // parse ISO UTC timestamp
        .utc()               // interpret it as UTC
        .utcOffset(210)      // +3:30 Iran timezone (210 minutes)
        .locale('fa')
        .format('jYYYY/jMM/jDD HH:mm')
    );
    // Collect all categories dynamically
    const categoriesSet = new Set();
    dates.forEach(date => {
      Object.keys(rawData[date]).forEach(cat => {
        if (cat !== "up_stream_per_minutes" && cat !== 'total') {  // <-- skip this key
          categoriesSet.add(cat);
        }
      });
    });
    const categories = Array.from(categoriesSet);

    // Prepare series data per category
    const series = categories.map(cat => ({
      name: cat,
      type: 'line',
      data: dates.map(date => (rawData[date][cat] / (devide ? (rawData[date]?.up_stream_per_minutes || 1) : 1))?.toFixed(2) || 0),
      smooth: true,
      showSymbol: false,
    }));

    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' },
        formatter: function (params) {
          // params is an array of all series points at the hovered X
          let total = 0;

          params.forEach(item => {
            // Convert value to number (they are strings due to .toFixed())
            total += Number(item.data || 0);
          });

          let tooltipHtml = `${params[0].axisValue}<br/>`;

          params.forEach(item => {
            tooltipHtml += `${item.marker} ${item.seriesName}: ${item.data}<br/>`;
          });

          tooltipHtml += `<b>مجموع: ${total.toFixed(2)}</b>`;

          return tooltipHtml;
        }
      },
      legend: {
        data: categories,
        top: '5%'
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '8%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: jalaliDates,
        axisLabel: { rotate: 45 }
      },
      yAxis: {
        type: 'value',
        name: 'تعداد'
      },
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

  return <VStack>
    <HStack w={'100%'} alignItems={'start'} padding={'20px'}>
      <Text fontSize={'18px'} fontWeight={'bold'}>{title}</Text>
    </HStack>
    <Box ref={chartRef} w="100%" h="500px" />;
  </VStack>

};

export default LineChart;
