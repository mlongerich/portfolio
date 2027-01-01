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

describe('Cardboard Trove connections', () => {
  test('has a line in from AI & Automation and out to AI Meeting Notes', () => {
    expect(ARROW_ENDPOINTS['ai-trove']).toEqual(['node-ai-tooling', 'node-cardboard-trove']);
    expect(ARROW_ENDPOINTS['trove-dash']).toEqual(['node-cardboard-trove', 'node-dashnote']);
  });

  test.each([['desktop', DiagramDesktop], ['mobile', DiagramMobile]])('%s draws both lines', (_, Diagram) => {
    const { container } = render(<Diagram {...props} />);
    expect(container.querySelector('.arr[data-arrow="ai-trove"]')).toBeInTheDocument();
    expect(container.querySelector('.arr[data-arrow="trove-dash"]')).toBeInTheDocument();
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
