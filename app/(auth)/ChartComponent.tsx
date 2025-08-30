'use client';

import React, { useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';

export default function MyChart() {
  // რომელი ზომებიც უნდა გამოისახოს
  const [chartSize, setChartSize] = useState({ height: 287.94, width: 422 });

  // როცა რეზოლუცია იცვლება, ვიწყებთ ხელახლა აღრიცხვას
  useEffect(() => {
    const handleResize = () => {
      // აქ შეგვიძლია განსაზღვროთ ზომები ეკრანის მიხედვით
      if (window.innerWidth < 600) {
        setChartSize({ height: 200, width: 300 });
      } else if (window.innerWidth >= 600 && window.innerWidth < 1000) {
        setChartSize({ height: 250, width: 350 });
      } else {
        setChartSize({ height: 287.94, width: 320 });
      }
    };

    // დამატება რეზოლუციის ცვლილების აქსესი
    window.addEventListener('resize', handleResize);
    
    // თავდაპირველადაც უნდა გავატაროთ
    handleResize();

    // ამოღება როცა კომპონენტი გაიხურება
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['რძე', 'მარწყვი', 'შაქარი'],
      top: 10,
      icon: 'none',
      itemWidth: 0,
      itemHeight: 0,
      left: 'center',
      orient: 'horizontal',
      itemGap: 40,
      formatter: function (name: string) {
        if (name === 'რძე') return '{milk|რძე}';
        if (name === 'მარწყვი') return '{straw|მარწყვი}';
        if (name === 'შაქარი') return '{sugar|შაქარი}';
        return name;
      },
      textStyle: {
        rich: {
          milk: {
            color: '#B2DF8A',
            fontFamily: 'BPG Glaho',
            fontSize: 12
          },
          straw: {
            color: '#A6CEE3',
            fontFamily: 'BPG Glaho',
            fontSize: 12
          },
          sugar: {
            color: '#1F78B4',
            fontFamily: 'BPG Glaho',
            fontSize: 12
          }
        }
      }
    },
    grid: {
      left: '0%',
      right: '4%',
      bottom: '8%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['','8 აპრილი',''], // მხოლოდ 8 აპრილი დატოვეთ
      axisLine: {
        lineStyle: {
          color: '#ffffff'
        }
      },
      axisLabel: {
        color: '#ffffff',
        formatter: function(value: string) {
          if (value.trim() === "8 აპრილი") {
            return "8 აპრილი";
          } else {
            return "";
          }
        }
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#ffffff'
        }
      },
      axisLabel: {
        color: '#ffffff'
      },
      splitLine: {
        lineStyle: {
          color: '#444'
        }
      }
    },
    series: [
      {
        name: 'რძე',
        data: [105, 150, 150],
        type: 'line',
        smooth: true,
        lineStyle: {
          color: '#B2DF8A'
        },
        markLine: {
          symbol: 'none',
          label: {
            show: true,
            formatter: '',
            color: '#ffffff',
            fontSize: 14,
            position: 'insideEndTop'
          },
          lineStyle: {
            color: '#ffffff',
            type: 'solid',
            width: 2
          },
          data: [{ xAxis: '8 აპრილი' }]
        },
        markPoint: {
          symbol: 'circle',
          symbolSize: 8,
          itemStyle: {
            color: '#B2DF8A'
          },
          data: [{ name: 'მონიშვნა', xAxis: '8 აპრილი', yAxis: 80 }]
        }
      },
      {
        name: 'მარწყვი',
        data: [95, 205, 350],
        type: 'line',
        smooth: true,
        lineStyle: {
          color: '#A6CEE3'
        },
        markPoint: {
          symbol: 'circle',
          symbolSize: 8,
          itemStyle: {
            color: '#A6CEE3'
          },
          data: [{ name: 'მონიშვნა', xAxis: '8 აპრილი', yAxis: 180 }]
        }
      },
      {
        name: 'შაქარი',
        data: [10, 210, 30],
        type: 'line',
        smooth: true,
        lineStyle: {
          color: '#1F78B4'
        },
        markPoint: {
          symbol: 'circle',
          symbolSize: 8,
          itemStyle: {
            color: '#1F78B4'
          },
          data: [{ name: 'მონიშვნა', xAxis: '8 აპრილი', yAxis: 300 }]
        }
      }
    ]
  };

  return (
    <ReactECharts
      option={option}
      style={{
        height: `${chartSize.height}px`,
        width: `${chartSize.width}px`,
        maxWidth: '800px',
        margin: '68px auto',
        backgroundColor: "#001519",
        borderRadius: "6px"
      }}
    />
  );
}
