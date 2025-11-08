import React, { useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';
import { type Point, createGeoJSON } from '../services/geometry';

interface SphereDisplayProps {
  points: { A: Point; B: Point; C: Point };
}

const SphereDisplay: React.FC<SphereDisplayProps> = ({ points }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [rotation, setRotation] = useState<[number, number, number]>([-20, -45, 0]);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    const parent = svg.node()?.parentElement;
    if (!parent) return;

    const { width, height } = parent.getBoundingClientRect();

    const projection = d3.geoOrthographic()
      .fitSize([width-20, height-20], { type: 'Sphere' })
      .translate([width / 2, height / 2])
      .rotate(rotation)
      .precision(0.1);

    const path = d3.geoPath(projection);

    const { trianglePolygon, triangleSides, triangleVertices } = createGeoJSON(points.A, points.B, points.C);

    const drag = d3.drag<SVGSVGElement, unknown>()
      .on('start', (event) => {
        // No special action on start needed for this implementation
      })
      .on('drag', (event) => {
        const k = 75 / projection.scale();
        setRotation(currentRotation => {
            const newRotation: [number, number, number] = [
                currentRotation[0] + event.dx * k,
                currentRotation[1] - event.dy * k,
                currentRotation[2],
            ];
            // Clamp latitude rotation
            newRotation[1] = Math.max(-90, Math.min(90, newRotation[1]));
            return newRotation;
        });
      });

    svg.call(drag);

    svg.selectAll('*').remove(); // Clear previous render

    const defs = svg.append('defs');
    
    // Gradient for the sphere body for a 3D effect
    const sphereGradient = defs.append('radialGradient')
        .attr('id', 'sphereGradient')
        .attr('cx', '25%')
        .attr('cy', '25%');
    sphereGradient.append('stop').attr('offset', '0%').attr('stop-color', '#2dd4bf');
    sphereGradient.append('stop').attr('offset', '100%').attr('stop-color', '#0c4a6e');

    // Gradient for the triangle fill
    const triangleGradient = defs.append('radialGradient')
        .attr('id', 'triangleGradient')
        .attr('cx', '50%')
        .attr('cy', '50%');
    triangleGradient.append('stop').attr('offset', '0%').attr('stop-color', '#fde047');
    triangleGradient.append('stop').attr('offset', '100%').attr('stop-color', '#14b8a6');


    // Sphere land
    svg.append('path')
      .datum({ type: 'Sphere' })
      .attr('d', path)
      .attr('fill', '#1e293b') // A deep slate blue
      .attr('stroke', '#334155')
      .attr('stroke-width', 1);

    // Graticule
    const graticule = d3.geoGraticule10();
    svg.append('path')
      .datum(graticule)
      .attr('d', path)
      .attr('stroke', '#334155')
      .attr('stroke-width', 0.5)
      .attr('fill', 'none');

    // Triangle fill
    svg.append('path')
      .datum(trianglePolygon)
      .attr('d', path)
      .attr('fill', 'url(#triangleGradient)')
      .attr('fill-opacity', 0.5)
      .attr('stroke', 'none');

    // Triangle sides
    svg.selectAll('.side')
      .data(triangleSides)
      .enter().append('path')
      .attr('class', 'side')
      .attr('d', path)
      .attr('stroke', '#facc15') // Golden yellow
      .attr('stroke-width', 2.5)
      .attr('fill', 'none');
      
    // Vertices
    svg.append('path')
      .datum(triangleVertices)
      .attr('d', path! .pointRadius(5))
      .attr('fill', '#f472b6')
      .attr('stroke', '#ec4899')
      .attr('stroke-width', 2);

  }, [points, rotation]);

  return <svg ref={svgRef} className="w-full h-full cursor-move" />;
};

export default SphereDisplay;