import React, { useEffect, useState } from 'react';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries, DateTime, Legend, Tooltip } from '@syncfusion/ej2-react-charts';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { useStateContext } from '../../contexts/ContextProvider';

export const LinePrimaryXAxis = {
  valueType: 'DateTime',
  labelFormat: 'MMM yyyy',
  intervalType: 'Months',
  edgeLabelPlacement: 'Shift',
  majorGridLines: { width: 0 },
  background: 'white',
};

export const LinePrimaryYAxis = {
  labelFormat: '{value}',
  rangePadding: 'None',
  minimum: 0,
  maximum: 50, // ajuste selon tes données
  interval: 10,
  lineStyle: { width: 0 },
  majorTickLines: { width: 0 },
  minorTickLines: { width: 0 },
};

const LineChart = () => {
  const { currentMode } = useStateContext();
  const [lineChartData, setLineChartData] = useState([[], []]); // 0 = offres, 1 = candidatures
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [monthsDropdown, setMonthsDropdown] = useState([]);

  useEffect(() => {
    const fetchLineData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:3000/api/dashboard/offers-chart', {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();

          // Transformer les données pour { x: Date, y: number }
          const offres = data.map(item => ({ x: new Date(item.date), y: item.offres }));
          const candidatures = data.map(item => ({ x: new Date(item.date), y: item.candidatures }));

          setLineChartData([offres, candidatures]);

          // Générer les mois disponibles pour le dropdown
          const uniqueMonths = Array.from(new Set(data.map(item => {
            const date = new Date(item.date);
            return `${date.getMonth()}-${date.getFullYear()}`;
          }))).map(str => {
            const [month, year] = str.split('-');
            return { Id: parseInt(month), Month: `Mois ${parseInt(month) + 1} ${year}` };
          });
          setMonthsDropdown(uniqueMonths);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchLineData();
  }, []);

  // Filtrer selon le mois sélectionné
  const filteredOffres = selectedMonth !== null
    ? lineChartData[0].filter(item => item.x.getMonth() === selectedMonth)
    : lineChartData[0];
  const filteredCandidatures = selectedMonth !== null
    ? lineChartData[1].filter(item => item.x.getMonth() === selectedMonth)
    : lineChartData[1];

  const lineCustomSeries = [
    {
      dataSource: filteredOffres,
      xName: 'x',
      yName: 'y',
      name: 'Offres',
      width: '2',
      marker: { visible: true, width: 10, height: 10 },
      type: 'Line',
    },
    {
      dataSource: filteredCandidatures,
      xName: 'x',
      yName: 'y',
      name: 'Candidatures',
      width: '2',
      marker: { visible: true, width: 10, height: 10 },
      type: 'Line',
    },
  ];

  return (
    <div>
      <ChartComponent
        id="line-chart"
        height="420px"
        primaryXAxis={LinePrimaryXAxis}
        primaryYAxis={LinePrimaryYAxis}
        chartArea={{ border: { width: 0 } }}
        tooltip={{ enable: true }}
        background={currentMode === 'Dark' ? '#33373E' : '#fff'}
        legendSettings={{ background: 'white' }}
      >
        <Inject services={[LineSeries, DateTime, Legend, Tooltip]} />
        <SeriesCollectionDirective>
          {lineCustomSeries.map((item, index) => (
            <SeriesDirective key={index} {...item} />
          ))}
        </SeriesCollectionDirective>
      </ChartComponent>
    </div>
  );
};

export default LineChart;
