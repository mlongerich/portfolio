export const REVEAL_ORDER = [
  'boundary',
  'boundary-label',
  'ns-leadership',
  'ns-leadership-label',
  'node-tech-lead',
  'ns-engineering',
  'ns-engineering-label',
  'node-platform-eng',
  'node-infra-eng',
  'node-ai-tooling',
  'ns-products',
  'ns-products-label',
  'node-airline',
  'node-dashnote',
  'node-donation-app',
  'node-pfa',
  'node-cardboard-trove',
  'ns-clients',
  'ns-clients-label',
  'node-telecom',
  'node-prem-school',
  'ns-obs',
  'ns-obs-label',
  'node-speaking',
  'node-codingame',
  'node-community-out',
  'footer-1',
];

export const ARROW_ENDPOINTS = {
  'tech-plat': ['node-tech-lead', 'node-platform-eng'],
  'tech-infra': ['node-tech-lead', 'node-infra-eng'],
  'tech-ai': ['node-tech-lead', 'node-ai-tooling'],
  'plat-air': ['node-platform-eng', 'node-airline'],
  'infra-air': ['node-infra-eng', 'node-airline'],
  'ai-dash': ['node-ai-tooling', 'node-dashnote'],
  'plat-pfa': ['node-platform-eng', 'node-pfa'],
  'ai-trove': ['node-ai-tooling', 'node-cardboard-trove'],
  'infra-trove': ['node-infra-eng', 'node-cardboard-trove'],
  'infra-don': ['node-infra-eng', 'node-donation-app'],
  'don-pfa': ['node-donation-app', 'node-pfa'],
  'infra-tel': ['node-infra-eng', 'node-telecom'],
  'plat-school': ['node-platform-eng', 'node-prem-school'],
  'ai-code': ['node-ai-tooling', 'node-codingame'],
  'ai-comm': ['node-ai-tooling', 'node-community-out'],
  'plat-speak': ['node-platform-eng', 'node-speaking'],
  'speak-comm': ['node-speaking', 'node-community-out'],
};

export const LARGE_KEYS = new Set([
  'boundary', 'ns-leadership', 'ns-engineering', 'ns-products', 'ns-clients', 'ns-obs',
]);

export const REVEAL_STAGGER = 110;

export const TOTAL = REVEAL_ORDER.length + Object.keys(ARROW_ENDPOINTS).length;

export const NODE_STATUSES = {
  'tech-lead': { loading: 'initializing', ready: 'running' },
  'platform-eng': { loading: 'deploying', ready: 'running' },
  'infra-eng': { loading: 'provisioning', ready: 'running' },
  'ai-tooling': { loading: 'starting', ready: 'running' },
  'airline': { loading: 'rolling out', ready: 'active' },
  'dashnote': { loading: 'scheduled', ready: 'building' },
  'donation-app': { loading: 'scheduled', ready: 'live · building' },
  'pfa': { loading: 'connecting', ready: 'running' },
  'cardboard-trove': { loading: 'in review', ready: 'live' },
  'telecom': { loading: 'loading', ready: 'shipped' },
  'prem-school': { loading: 'loading', ready: 'completed' },
  'speaking': { loading: 'pending', ready: 'available' },
  'codingame': { loading: 'loading', ready: 'won · 2017' },
  'community-out': { loading: 'spinning up', ready: 'running' },
};
