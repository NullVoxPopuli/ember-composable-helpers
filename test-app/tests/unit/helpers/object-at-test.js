import { A as emberArray } from '@ember/array';
import ArrayProxy from '@ember/array/proxy';
import { objectAt } from 'ember-composable-helpers/helpers/object-at';
import { module, test } from 'qunit';

module('Unit | Helper | object-at', function() {
  let testData = [
    { label: 'arrays', array: ['a', 'b'] },
    { label: 'frozen arrays', array: Object.freeze(['a', 'b']) },
    { label: 'Ember arrays', array: emberArray(['a', 'b']) },
    { label: 'array proxies', array: ArrayProxy.create({ content: ['a', 'b'] }) },
    { label: 'array-like objects', array: { 0: 'a', 1: 'b', length: 2 } }
  ];

  testData.forEach(({ label, array }) => {
    test(`it works with ${label}`, function(assert) {
      assert.strictEqual(objectAt(1, array), 'b', 'should return the item');
      assert.strictEqual(objectAt('1', array), 'b', 'should accept a string index');
      assert.strictEqual(objectAt(-1, array), undefined, 'should not count from the end');
      assert.strictEqual(objectAt(2, array), undefined, 'should be undefined past the end');
    });
  });
});
