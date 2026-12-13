import EmberObject from '@ember/object';
import ObjectProxy from '@ember/object/proxy';
import isObject from 'ember-composable-helpers/utils/is-object';
import { module, test } from 'qunit';

module('Unit | Utility | is object', function() {
  let testData = [
    {
      label: 'POJOs',
      value: { foo: 'bar' },
      expected: true
    },
    {
      label: 'EmberObjects',
      value: EmberObject.create({ foo: 'bar' }),
      expected: true
    },
    {
      label: 'ObjectProxies',
      value: ObjectProxy.create({
        content: EmberObject.create({ foo: 'bar' })
      }),
      expected: true
    },
    {
      label: 'null',
      value: null,
      expected: false
    },
    {
      label: 'arrays',
      value: [],
      expected: false
    },
    {
      label: 'dates',
      value: new Date(),
      expected: false
    },
    {
      label: 'errors',
      value: new Error(),
      expected: false
    },
    {
      label: 'regular expressions',
      value: /a/,
      expected: false
    },
    {
      label: 'functions',
      value() {},
      expected: false
    }
  ];

  testData.forEach(({ label, value, expected }) => {
    test(`it works with ${label}`, function(assert) {
      let result = isObject(value);
      assert.strictEqual(result, expected, `should be ${expected}`);
    });
  });
});
