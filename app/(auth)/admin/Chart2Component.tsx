'use client';

import ReactECharts from 'echarts-for-react';

export default function MyChart() {
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#001519',
      textStyle: {
        color: '#fff'
      }
    },
    grid: {
      left: '0%',
      right: '8%',
      top: '20%',
      bottom: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['იან', 'თებ', 'მარტ'],
      axisLine: {
        lineStyle: {
          color: '#fff'
        }
      },
      axisLabel: {
        color: '#fff',
        fontSize: 12,
        // formatter: function (value: string) {
        //   return value === 'თებ' ? 'თებ' : '';
        // }
      },
      splitLine: {
        show: false
      }
    },
    yAxis: {
      type: 'value',
      min: 10200,
      
      max: 12490,
      axisLine: {
        show: true,
        lineStyle: {
          color: '#fff'
        }
      },
      axisLabel: {
        color: '#fff',
        fontSize: 12,
        formatter: function (value: number) {
          if (value === 10500) return '10500₾';
          if (value === 11500) return '11,574.07₾';
          if (value === 12490) return '12,490₾';
          return '';
        }
      },
      splitLine: {
        lineStyle: {
          color: '#444'
        },
        splitNumber: 3, 
      }
    },
    series: [
      {
        data: [10500, 11574.07, 12490],
        type: 'line',
        smooth: true,
        lineStyle: {
          width: 2,
          color: '#A6CEE3'
        },
        symbol: 'circle',
        symbolSize: 6,
        itemStyle: {
          color: '#A6CEE3'
        },
        markLine: {
          symbol: 'none',
          label: {
            show: false // ✅ ვაქრობთ რიცხვს ხაზზე
          },
          lineStyle: {
            color: '#A6CEE3', // ✅ ხაზის ფერი იგივეა რაც დიაგრამის
            type: 'solid',
            width: 2
          },
          data: [{ xAxis: 'თებ' }]
        
        },
        markPoint: {
          // ✅ ვაქრობთ მთლიანად
          data: []
        }
      }
    ]
  };

  return (
    <ReactECharts
      option={option}
      style={{
        height: '287.94px',
        width: '422px',
        maxWidth: '800px',
        margin: '68px auto',
        backgroundColor: '#001519',
        borderRadius: '6px'
      }}
    />
  );
}
