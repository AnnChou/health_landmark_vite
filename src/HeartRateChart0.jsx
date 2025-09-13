import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const HeartRateChart = ({ data }) => {
  const ref = useRef();

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 300;
    const height = 150;

    const x = d3.scaleLinear().domain([0, data.length - 1]).range([0, width]);
    const y = d3.scaleLinear().domain([d3.min(data), d3.max(data)]).range([height, 0]);

    const line = d3.line().x((d, i) => x(i)).y(d => y(d));

    svg.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', 'red')
      .attr('stroke-width', 2)
      .attr('d', line);
  }, [data]);

  return <svg ref={ref} width={300} height={150} />;
};

export default HeartRateChart;
