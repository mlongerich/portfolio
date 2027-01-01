import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { DiagramDesktop } from './DiagramDesktop';
import { DiagramMobile } from './DiagramMobile';
import { ARROW_ENDPOINTS } from '../../data/diagramData';

const props = {
  revealed: new Set(),
  revealedArrows: new Set(),
  nodeStatuses: {},
  activeNodeId: null,
  pinnedNodeId: null,
  handlers: {},
};

test.each([['desktop', DiagramDesktop], ['mobile', DiagramMobile]])('%s connects Donation App to Infrastructure and Projects For Asia', (_, Diagram) => {
  expect(ARROW_ENDPOINTS['infra-don']).toEqual(['node-infra-eng', 'node-donation-app']);
  expect(ARROW_ENDPOINTS['don-pfa']).toEqual(['node-donation-app', 'node-pfa']);
  const { container } = render(<Diagram {...props} />);
  expect(container.querySelector('.arr[data-arrow="infra-don"]')).toBeInTheDocument();
  expect(container.querySelector('.arr[data-arrow="don-pfa"]')).toBeInTheDocument();
});

describe('Cardboard Trove connections', () => {
  test('has lines in from AI & Automation and Infrastructure', () => {
    expect(ARROW_ENDPOINTS['ai-trove']).toEqual(['node-ai-tooling', 'node-cardboard-trove']);
    expect(ARROW_ENDPOINTS['infra-trove']).toEqual(['node-infra-eng', 'node-cardboard-trove']);
  });

  test.each([['desktop', DiagramDesktop], ['mobile', DiagramMobile]])('%s draws both lines', (_, Diagram) => {
    const { container } = render(<Diagram {...props} />);
    expect(container.querySelector('.arr[data-arrow="ai-trove"]')).toBeInTheDocument();
    expect(container.querySelector('.arr[data-arrow="infra-trove"]')).toBeInTheDocument();
  });
});

test('desktop products row 2 has equal boxes aligned to row 1 edges', () => {
  const { container } = render(<DiagramDesktop {...props} />);
  const box = (id) => {
    const rect = container.querySelector(`[data-node="${id}"] .node-rect`);
    const x = Number(rect.getAttribute('x'));
    const width = Number(rect.getAttribute('width'));
    return { left: x, right: x + width, width };
  };
  expect(box('pfa').width).toBe(box('cardboard-trove').width);
  expect(box('pfa').left).toBe(box('airline').left);
  expect(box('cardboard-trove').right).toBe(box('donation-app').right);
});

test('desktop arrow labels never sit on a box', () => {
  const { container } = render(<DiagramDesktop {...props} />);
  const num = (el, name) => Number(el.getAttribute(name));
  const boxes = [...container.querySelectorAll('.node-rect')];
  const covered = [...container.querySelectorAll('.arrow-label')].filter((label) => {
    // Approximate text bounds: 7px per character, 10px above the baseline, 3px below.
    const width = label.textContent.length * 7;
    const shift = { start: 0, middle: width / 2, end: width }[label.getAttribute('text-anchor')];
    const left = num(label, 'x') - shift;
    const y = num(label, 'y');
    return boxes.some((b) =>
      left < num(b, 'x') + num(b, 'width') && left + width > num(b, 'x') &&
      y - 10 < num(b, 'y') + num(b, 'height') && y + 3 > num(b, 'y'));
  });
  expect(covered.map((label) => label.textContent)).toEqual([]);
});
