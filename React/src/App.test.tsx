import { render } from '@testing-library/react';
import App from './App';

HTMLCanvasElement.prototype.toDataURL = () => 'data:,';

test('renders the chart with SVG pattern fills', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.dxc-chart')).toBeInTheDocument();
  const bars = container.querySelectorAll('.dxc-series rect');
  expect(Array.from(bars, (bar) => bar.getAttribute('fill'))).toEqual([
    'url(#Gradient1)',
    'url(#Gradient2)',
    'url(#Gradient3)',
    'url(#Pattern1)',
    'url(#PointImage)',
    'url(#TriangleSvg)',
  ]);
  expect(container.querySelector('.dxc-background rect')).toHaveAttribute('fill', 'url(#Background)');
});
