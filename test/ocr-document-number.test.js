const test = require('node:test');
const assert = require('node:assert/strict');
const { ocrService } = require('../server/ocr-service');

const cases = [
  ['single-letter suffix', 'Numero Documento: 123/s', '123/s'],
  ['numeric suffix', 'Numero Documento: 456/8', '456/8'],
  ['multi-letter suffix', 'Numero Documento: 123/AB', '123/AB'],
  ['mixed alphanumeric suffix', 'Numero Documento: 234/A12', '234/A12'],
  ['numeric-leading mixed suffix', 'Numero Documento: 345/8B', '345/8B'],
  ['longer document number', 'Numero Documento: 1234/AB', '1234/AB'],
  ['longer numeric document number', 'Numero Documento: 12345/67', '12345/67'],
  ['punctuated identifier', '| 234/ABC |', '234/ABC'],
  ['legacy dash separator', 'Numero Documento: 123-AB', '123-AB'],
  ['no identifier', 'Nessun documento', null],
];

for (const [name, input, expected] of cases) {
  test(name, () => {
    assert.equal(ocrService.extractNumeroDocumento(input), expected);
  });
}
