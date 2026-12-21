import { expect, it } from 'vitest';
import { validateEvidence } from '../protocol/evidence-v1.mjs';

const evidence = {
  protocol: 'info-card-evidence',
  version: 1,
  request_id: 'example-1',
  overview: '使用说明',
  sources: [{ id: 'doc-1', title: '安装', url: 'https://example.org/install', text: '离线示例' }],
};

it('preserves a v1 evidence response through JSON serialization', () => {
  expect(validateEvidence(JSON.parse(JSON.stringify(evidence)))).toEqual(evidence);
});

it('rejects unsupported versions and ambiguous source IDs', () => {
  expect(() => validateEvidence({ ...evidence, version: 2 })).toThrow('EVIDENCE_FORMAT_INVALID');
  expect(() => validateEvidence({ ...evidence, sources: [...evidence.sources, ...evidence.sources] }))
    .toThrow('EVIDENCE_FORMAT_INVALID');
});
