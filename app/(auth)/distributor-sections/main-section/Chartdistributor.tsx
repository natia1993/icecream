'use client';

import ReactECharts from 'echarts-for-react';
import styles from "../../styles/Mainsection.module.css";

export default function Chart3() {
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
      data: ['მარტი', 'აპრილი'],
      axisLine: {
        lineStyle: {
          color: '#fff'
        }
      },
      axisLabel: {
        color: '#fff',
        fontSize: 12,
      },
      splitLine: {
        show: false
      }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 150,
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
          if (value === 60) return '50';
          if (value === 120) return '100';
          if (value === 150) return '150';
          return '';
        }
      },
      splitLine: {
        show: true, // ეს არის, რომ ჰორიზონტალური ხაზები გამოჩნდეს
        lineStyle: {
          color: 'rgba(31, 120, 180, 0.80)' // ხაზის ფერი
        },
        // განათავსეთ 3 ხაზზე: y=50, y=100, y=150
        data: [
          { yAxis: 60 },
          { yAxis: 120 },
          { yAxis: 150 }
        ],
      }
    },
    series: [
      {
        // აქ უნდა იყოს მონაცემები, თუ ისინი გაქვთ
      },
    ]
  };

  return (
    <div className={styles.chartContainer}>
      {/* SVG Overlay */}
      <div className={styles.twosvgs}>
        <svg xmlns="http://www.w3.org/2000/svg" width="258" height="145" viewBox="0 0 258 145" fill="none">
          <path d="M0.142944 23.7905L257.803 0.403198V144.794H0.142944V23.7905Z" fill="#1F78B4" fillOpacity="0.8"/>
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" width="258" height="144" viewBox="0 0 258 144" fill="none">
          <path d="M0.142944 0.420044L257.803 19.74V143.794H0.142944V0.420044Z" fill="#A6CEE3" fillOpacity="0.8"/>
        </svg>
      </div>

      {/* Chart */}
      <ReactECharts
        option={option}
        style={{
          height: '208px',
           width: '300px',
          backgroundColor: '#001519',
          borderRadius: '6px',
          margin: '0px auto',
          position:"relative"
        }}
      />
    </div>
  );
}
