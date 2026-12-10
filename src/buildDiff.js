import lodash from 'lodash';

const buildDiff = (before, after) => {
    const keys = lodash.sortBy(lodash.union(Object.keys(before), Object.keys(after)));

    return keys.map((key) => {
        const oldValue = before[key];
        const newValue = after[key];

        if (!Object.hasOwn(before, key)) {
            return { key, type: 'added', value: newValue };
        }

        if (!Object.hasOwn(after, key)) {
            return { key, type: 'removed', value: oldValue };
        }

        if (lodash.isPlainObject(oldValue) && lodash.isPlainObject(newValue)) {
            return { key, type: 'nested', children: buildDiff(oldValue, newValue) };
        }

        if (lodash.isEqual(oldValue, newValue)) {
            return { key, type: 'unchanged', value: oldValue };
        }

        return { key, type: 'changed', oldValue, newValue };
    });
};

export default buildDiff;
