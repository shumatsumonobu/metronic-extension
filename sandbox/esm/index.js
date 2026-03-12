import {components, utils, validators} from 'metronic-extension';

console.log('=== ESM Import Test ===');
console.log('components:', Object.keys(components));
console.log('utils:', Object.keys(utils));
console.log('validators:', Object.keys(validators));

// Verify key components exist
const expected = ['DataTable', 'BarChart', 'LineChart', 'PieChart', 'Modal', 'Dialog', 'Validation', 'Dropzone', 'ImageInput', 'Tagify', 'Tree', 'BlockUI', 'Toast', 'APIClient'];
const missing = expected.filter(name => !(name in components));
if (missing.length) {
  console.error('MISSING components:', missing);
  process.exit(1);
} else {
  console.log('All expected components found.');
}

console.log('ESM test passed!');
