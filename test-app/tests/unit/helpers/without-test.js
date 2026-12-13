import { without } from 'ember-composable-helpers/helpers/without';
import { module, test } from 'qunit';

module('Unit | Helper | without', function() {
  test('it returns the array with the given value ommitted', function(assert) {
    let expectedResult = [42, 56];
    let result = without(78, [42, 56, 78]);

    assert.deepEqual(result, expectedResult, 'should return the remaining values');
  });

  test('it returns the array with the given values ommitted', function(assert) {
    let expectedResult = [78];
    let result = without([42, 56], [42, 56, 78]);

    assert.deepEqual(result, expectedResult, 'should return the remaining values');
  });

  test('it returns the same array when no values are ommitted', function(assert) {
    let expectedResult = [42, 56, 78];
    let result = without('foo', [42, 56, 78]);

    assert.deepEqual(result, expectedResult, 'should return the same array');
  });

  test('it can remove NaN', function(assert) {
    assert.deepEqual(without(NaN, [1, NaN]), [1]);
  });

  test('it does not change the given array', function(assert) {
    let array = [42, 56, 78];

    without(78, array);

    assert.deepEqual(array, [42, 56, 78]);
  });

  test('it works with a frozen array', function(assert) {
    assert.deepEqual(without(78, Object.freeze([42, 56, 78])), [42, 56]);
  });
});
