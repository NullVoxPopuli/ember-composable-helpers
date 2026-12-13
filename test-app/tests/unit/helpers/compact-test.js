import { A as emberArray } from '@ember/array';
import ObjectProxy from '@ember/object/proxy';
import { compact } from 'ember-composable-helpers/helpers/compact';
import { module, test } from 'qunit';

module('Unit | Helper | compact', function() {
  test('it removes blank values', function(assert) {
    let blank = [
      null,
      undefined,
      '',
      ' \n\t',
      [],
      emberArray(),
      new Map(),
      new Set(),
      { size: 0 },
      { length: 0 },
      ObjectProxy.create({ content: [] })
    ];

    assert.deepEqual(compact([blank]), [], 'should be empty');
  });

  test('it keeps everything else', function(assert) {
    let present = [
      0,
      NaN,
      false,
      ' a ',
      [null],
      {},
      new Date(0),
      new Set([1]),
      { size: 1, length: 0 },
      { length: 1 },
      function() {},
      ObjectProxy.create({ content: [1] }),
      ObjectProxy.create()
    ];
    let result = compact([present]);

    assert.strictEqual(result.length, present.length, 'should keep every value');
    assert.ok(result.every((value, index) => Object.is(value, present[index])), 'should keep the order');
  });
});
