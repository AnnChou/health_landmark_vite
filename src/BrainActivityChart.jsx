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

    const g = svg.append('g');

    // Zoom behavior
    const zoom = d3.zoom()
      .scaleExtent([1, 3])
      .translateExtent([[0, 0], [width, height]])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    // Tooltip
    const tooltip = d3.select('body').append('div')
      .attr('class', 'tooltip')
      .style('position', 'absolute')
      .style('background', '#eee')
      .style('padding', '4px')
      .style('border', '1px solid #ccc')
      .style('display', 'none');

    // Bars
    g.selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('x', d => x(d.region))
      .attr('y', y(0))
      .attr('width', x.bandwidth())
      .attr('height', 0)
      .attr('fill', 'steelblue')
      .on('mouseover', (event, d) => {
        tooltip.style('display', 'block')
          .html(`${d.region}: ${d.activity}`)
          .style('left', event.pageX + 'px')
          .style('top', event.pageY - 28 + 'px');
      })
      .on('mouseout', () => tooltip.style('display', 'none'))
      .on('click', (event, d) => {
        alert(`Clicked on ${d.region}: ${d.activity}`);
      })
      .transition()
      .duration(800)
      .attr('y', d => y(d.activity))
      .attr('height', d => height - margin.bottom - y(d.activity));
  }, [data]);

  return <svg ref={ref} width={300} height={150} />;
};

export default BrainActivityChart;
