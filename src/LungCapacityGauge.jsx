import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const LungCapacityGauge = ({ capacity }) => {
  const ref = useRef();

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 200;
    const height = 200;
    const radius = Math.min(width, height) / 2;

    const arc = d3.arc()
      .innerRadius(radius - 20)
      .outerRadius(radius)
      .startAngle(0)
      .endAngle((capacity / 100) * 2 * Math.PI);

    svg.append('g')
      .attr('transform', `translate(${width / 2},${height / 2})`)
      .append('path')
      .attr('d', arc)
      .attr('fill', 'green');

    svg.append('text')
      .attr('x', width / 2)
      .attr('y', height / 2 + 5)
      .attr('text-anchor', 'middle')
      .attr('font-size', '16px')
      .text(`${capacity}%`);
  }, [capacity]);

  return <svg ref={ref} width={200} height={200} />;
};

export default LungCapacityGauge;
