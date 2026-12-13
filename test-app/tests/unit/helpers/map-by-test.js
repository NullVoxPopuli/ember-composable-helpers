import { mapBy } from 'ember-composable-helpers/helpers/map-by';
import { module, test } from 'qunit';

module('Unit | Helper | map-by', function() {
  let pairs = [['a', 1], ['b', 2]];

  test('it accepts 0 as the path', function(assert) {
    assert.deepEqual(mapBy([0, pairs]), ['a', 'b']);
  });

  [undefined, null, ''].forEach((path) => {
    test(`it returns nothing when the path is ${JSON.stringify(path)}`, function(assert) {
      assert.deepEqual(mapBy([path, pairs]), []);
    });
  });
});
