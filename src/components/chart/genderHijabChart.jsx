import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const GenderHijabChart = ({ data }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!data) return;

    const chart = echarts.init(chartRef.current);
    const rawData = data;
    const total = rawData.total_unique_ids || 1;

    const genderLabelsWithPercents = rawData.genders.map(item => {
      const percent = ((item.unique_id_count / total) * 100).toFixed(1);
      return `${item.gender} (${percent}%) - ${item.unique_id_count}`;
    });

    // "کل" first, then genders
    const categories = ['کل', ...genderLabelsWithPercents];

    // Collect hijab types
    const hijabTypesSet = new Set();
    rawData.genders.forEach(g => {
      Object.keys(g.hijab_class_distribution || {}).forEach(type => {
        const label = type?.trim() === '' ? 'مرد' : type || 'نامعلوم';
        hijabTypesSet.add(label);
      });
    });
    const hijabTypes = Array.from(hijabTypesSet);

    // Color map
    const hijabColorMap = {
      'بی حجاب': '#EF4444',     // Red
      'با حجاب': '#10B981',     // Green
      'حجاب ناقص': '#FACC15',   // Yellow
      'مرد': '#3B82F6',         // Blue
      'نامعلوم': '#A855F7'      // Purple
    };

    // Helper: reorder data so "کل" value is first, then genders
    function reorderDataForCategory(dataArray, klValue) {
      return [klValue, ...dataArray];
    }

    const hijabSeries = hijabTypes.map(type => {
      // Prepare data array for this hijab type, for genders only
      const genderData = rawData.genders.map(g => {
        const distribution = g.hijab_class_distribution || {};
        const safeKey = type === 'مرد' ? '' : type;
        return distribution[safeKey] ?? '';
      });

      return {
        name: type,
        type: 'bar',
        stack: 'total',
        barWidth: 100,
        itemStyle: {
          color: hijabColorMap[type] || undefined
        },
        label: {
          show: true,
          position: 'inside',
          formatter: (params) => {
            const idx = params.dataIndex;
            if (idx === 0) {
              // No hijab breakdown for "کل" so return empty label
              return '';
            }
            const genderIndex = idx - 1;
            const gender = rawData.genders[genderIndex];
            const totalForGender = gender?.unique_id_count || 1;
            const value = params.value;

            // If gender is "مرد", don't show percent, only value
            if (gender?.gender === 'مرد') {
              return `${value}`;
            }

            const percent = ((value / totalForGender) * 100).toFixed(1);
            return `(${percent}%) ${value}`;
          }
        },
        emphasis: {
          focus: 'series'
        },
        data: reorderDataForCategory(
          genderData,
          ''  // No data for "کل" bars for hijab types
        )
      };
    });

    // Total series data: "کل" first, then empty for genders
    const totalSeries = {
      name: 'کل',
      type: 'bar',
      stack: null,
      barWidth: 100,
      label: {
        show: true,
        position: 'inside',
        formatter: '{c}'
      },
      emphasis: {
        focus: 'series'
      },
      data: reorderDataForCategory(
        rawData.genders.map(() => ''),
        total
      )
    };

    const series = [...hijabSeries, totalSeries];

    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' }
      },
      legend: {
        top: 'top'
      },
      xAxis: {
        type: 'category',
        data: categories,
        axisLabel: {
          interval: '',
          rotate: 15,
          align: 'center',
          verticalAlign: 'middle',
        }
      },
      yAxis: {
        type: 'value',
        name: 'تعداد'
      },
      series: series,
      barCategoryGap: '50%',
      barGap: '0%'
    };

    chart.setOption(option);

    return () => {
      chart.dispose();
    };
  }, [data]);

  return <div ref={chartRef} style={{ width: '100%', height: '400px' }} />;
};

export default GenderHijabChart;
