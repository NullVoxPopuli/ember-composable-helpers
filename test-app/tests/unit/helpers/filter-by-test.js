import { filterBy } from 'ember-composable-helpers/helpers/filter-by';
import { module, test } from 'qunit';

module('Unit | Helper | filter-by', function() {
  let pairs = [['a', 1], ['b', 2]];

  test('it accepts 0 as the path', function(assert) {
    assert.deepEqual(filterBy([0, 'b', pairs]), [pairs[1]]);
  });

  [undefined, null, ''].forEach((path) => {
    test(`it returns nothing when the path is ${JSON.stringify(path)}`, function(assert) {
      assert.deepEqual(filterBy([path, 'b', pairs]), []);
    });
  });
});
