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

    const arcGenerator = d3.arc()
      .innerRadius(radius - 20)
      .outerRadius(radius)
      .startAngle(0);

    const g = svg.append('g')
      .attr('transform', `translate(${width / 2},${height / 2})`);

    const arcPath = g.append('path')
      .datum({ endAngle: 0 })
      .attr('fill', 'green')
      .attr('d', arcGenerator);

    arcPath.transition()
      .duration(1000)
      .attrTween('d', () => {
        const interpolate = d3.interpolate(0, (capacity / 100) * 2 * Math.PI);
        return t => arcGenerator({ endAngle: interpolate(t) });
      });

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
