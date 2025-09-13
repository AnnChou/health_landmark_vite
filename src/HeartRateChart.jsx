import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const HeartRateChart = ({ data }) => {
  const ref = useRef();

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 300;
    const height = 150;
    const margin = { top: 20, right: 20, bottom: 30, left: 30 };

    const x = d3.scaleLinear()
      .domain([0, data.length - 1])
      .range([margin.left, width - margin.right]);

    const y = d3.scaleLinear()
      .domain([d3.min(data), d3.max(data)])
      .range([height - margin.bottom, margin.top]);

    const line = d3.line()
      .x((d, i) => x(i))
      .y(d => y(d));

    const g = svg.append('g');

    g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', 'red')
      .attr('stroke-width', 2)
      .attr('d', line)
      .transition()
      .duration(800)
      .ease(d3.easeLinear)
      .attr('d', line);

    // Add zoom behavior
    const zoom = d3.zoom()
      .scaleExtent([1, 5])
      .translateExtent([[0, 0], [width, height]])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);
  }, [data]);

  return <svg ref={ref} width={300} height={150} />;
};

export default HeartRateChart;
