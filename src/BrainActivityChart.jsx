import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const BrainActivityChart = ({ data }) => {
  const ref = useRef();

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 300;
    const height = 150;
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };

    const x = d3.scaleBand()
      .domain(data.map(d => d.region))
      .range([margin.left, width - margin.right])
      .padding(0.1);

    const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.activity)])
      .range([height - margin.bottom, margin.top]);

    svg.selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('x', d => x(d.region))
      .attr('y', d => y(d.activity))
      .attr('width', x.bandwidth())
      .attr('height', d => height - margin.bottom - y(d.activity))
      .attr('fill', 'steelblue');
  }, [data]);

  return <svg ref={ref} width={300} height={150} />;
};

export default BrainActivityChart;
