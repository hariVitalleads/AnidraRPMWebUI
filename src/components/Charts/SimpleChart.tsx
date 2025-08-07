import { ChartContainer } from './SimpleChartStyles';
import { useRef, useEffect, useMemo, memo, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
} from 'chart.js';
import zoomPlugin from 'chartjs-plugin-zoom';

ChartJS.register(
  LinearScale,
  CategoryScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  zoomPlugin
);

type Props = {
  duration: number;
  signals: number[];
  offset: 0 | 8;
};

const ECG_LIVE_FREQUENCY = 300;

function SimpleChart({ signals, offset, duration }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<ChartJS | null>(null);
  const [maxXValue, setMaxXValue] = useState<number>(0); 

  const data = useMemo(() => {
    const startIndex = offset ? ECG_LIVE_FREQUENCY * offset - 1 : 0;
    const endIndex = ECG_LIVE_FREQUENCY * (offset + duration) - 1;
    const dataSlice = signals.slice(startIndex, endIndex).map((value, index) => ({
      x: index / ECG_LIVE_FREQUENCY + offset,
      y: value
    }));    
    const maxX = dataSlice.reduce((max, item) => item.x > max ? item.x : max, 0);
    setMaxXValue(maxX);
    return dataSlice;
  }, [offset, signals, duration]);

  useEffect(() => {
    if (canvasRef.current && !chartRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;

      chartRef.current = new ChartJS(ctx, {
        type: 'line',
        data: {
          datasets: [
            {
              borderColor: 'rgb(0,0,0)',
              borderWidth: 1,
              data: data,
              label: 'ECG',
              pointRadius: 0,
              tension: 0.1,
            },
          ],
        },

        options: {
          responsive: true,
          elements: {
            line: {
              tension: 0,
            },
          },
          interaction: {
            axis: 'x',
            intersect: false,
            mode: 'nearest',
          },
          maintainAspectRatio: false,
          scales: {
            x: {
              grid: {
                color: (context) => {
                  return isMajorGridLine(context.tick.value, 0.2, 0.05)
                    ? '#dc2626'
                    : '#F87171'
                },
                lineWidth: (context) => {
                  return isMajorGridLine(context.tick.value, 0.2, 0.05)
                    ? 0.5
                    : 0.15
                },
              },
              ticks: {
                autoSkip: false,
                callback: function (value, _index, _ticks) {
                  const tickValue = value as number
                  return isMajorGridLine(tickValue, 1)
                    ? `${tickValue.toFixed(0)}s`
                    : ''
                },
                font: {
                  size: 10,
                },
                maxRotation: 0,
                stepSize: 0.04,
              },
              type: 'linear',
              title: {
                display: true,
                text: 'Time (s)',
              },
              min: 0, 
              max: maxXValue, 
            },
            y: {
              grid: {                
                color: (context) => {
                  return isMajorGridLine(context.tick.value, 0.5, 0.05)
                    ? '#dc2626'
                    : '#F87171'
                },
                lineWidth: (context) => {
                  return isMajorGridLine(context.tick.value, 0.5, 0.05)
                    ? 0.5
                    : 0.15
                },
              },
              ticks: {
                display: false,
                autoSkip: false,
                callback: function (value, _index, _ticks) {
                  const tickValue = value as number
                  return isMajorGridLine(tickValue, 0.01)
                    ? tickValue.toFixed(2)
                    : ''
                },
                font: {
                  size: 10,
                },
                stepSize: 0.001,
              },                          
              title: {
                display: true,
                text: 'Voltage (mV)',
              },
            },
          },
          plugins: {
            zoom: {
              limits: {
                x: { min: 0, max: maxXValue }, // set zoom limits for x-axis
              },
              pan: {
                enabled: true,
                mode: 'x',
                threshold: 10,
                onPan: ({chart}) => {                
                  let xScale = chart.scales.x;
                  if (xScale.min < 0) {
                    xScale.min = 0;
                  }
                  if (xScale.max > maxXValue) {
                    xScale.max = maxXValue;
                  }
                },
              },
              zoom: {
                wheel: {
                  enabled: true
                },
                pinch: {
                  enabled: true
                },
                mode: 'x',
                onZoom: ({chart}) => {                  
                  let xScale = chart.scales.x;
                  if (xScale.min < 0) {
                    xScale.min = 0;
                  }
                  if (xScale.max > maxXValue) {
                    xScale.max = maxXValue;
                  }
                }
              }
            }
          }
        },
      });
    }

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    }
  }, [data]);

  return (
    <ChartContainer>
      <canvas ref={canvasRef}></canvas>
    </ChartContainer>
  );
}
function isMajorGridLine(
  tickValue: number,
  divisor: number,
  threshold: number = 0
): boolean {
  return Math.abs(Math.abs(tickValue * 10) % (divisor * 10)) <= threshold
}
const MemoizedSimpleChart = memo(SimpleChart);
export { SimpleChart, MemoizedSimpleChart };
