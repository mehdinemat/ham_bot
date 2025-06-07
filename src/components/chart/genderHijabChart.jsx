import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const GenderHijabChart = ({data}) => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);

    // Original input data
    const rawData = data

    // Extract gender names
    const genders = rawData.genders.map(item => item.gender);

    // Gather all hijab class types dynamically
    const hijabTypesSet = new Set();
    rawData.genders.forEach(g => {
      Object.keys(g.hijab_class_distribution).forEach(type => {
        hijabTypesSet.add(type || 'نامشخص'); // handle empty key as "نامشخص"
      });
    });
    const hijabTypes = Array.from(hijabTypesSet);

    // Prepare series for each hijab type
    const series = hijabTypes.map((type) => ({
      name: type,
      type: 'bar',
      stack: 'total',
      label: {
        show: true,
        position: 'inside',
        formatter: '{c}'
      },
      emphasis: {
        focus: 'series'
      },
      data: rawData.genders.map(g => {
        const distribution = g.hijab_class_distribution || {};
        const safeKey = type === 'نامشخص' ? '' : type;
        return distribution[safeKey] ;
      })
    }));

    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      legend: {
        top: 'top'
      },
      xAxis: {
        type: 'category',
        data: genders
      },
      yAxis: {
        type: 'value'
      },
      series
    };

    chart.setOption(option);

    return () => {
      chart.dispose();
    };
  }, [data]);

  return <div ref={chartRef} style={{ width: '100%', height: '400px' }} />;
};

export default GenderHijabChart;
