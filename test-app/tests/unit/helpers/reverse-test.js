import { reverse } from 'ember-composable-helpers/helpers/reverse';
import { module, test } from 'qunit';

module('Unit | Helper | reverse', function() {
  test('it works with a frozen array', function(assert) {
    assert.deepEqual(reverse([Object.freeze([1, 2, 3])]), [3, 2, 1]);
  });
});
