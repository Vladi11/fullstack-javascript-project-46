import lodash from 'lodash';

const indent = (depth) => ' '.repeat(depth * 4);

const wrap = (lines, depth) => ['{', ...lines, `${indent(depth)}}`].join('\n');

const stringify = (value, depth) => {
    if (lodash.isPlainObject(value)) {
        const lines = Object.entries(value).map(
            ([key, child]) => `${indent(depth + 1)}${key}: ${stringify(child, depth + 1)}`,
        );
        return wrap(lines, depth);
    }

    return Array.isArray(value) ? JSON.stringify(value) : String(value);
};

const stylish = (diff, depth = 0) => {
    const prefix = `${indent(depth)}  `;
    const lines = diff.flatMap(({ key, type, value, oldValue, newValue, children }) => {
        const line = (marker, data) => `${prefix}${marker} ${key}: ${stringify(data, depth + 1)}`;

        switch (type) {
            case 'nested':
                return `${indent(depth + 1)}${key}: ${stylish(children, depth + 1)}`;
            case 'added':
                return line('+', value);
            case 'removed':
                return line('-', value);
            case 'changed':
                return [line('-', oldValue), line('+', newValue)];
            case 'unchanged':
                return line(' ', value);
            default:
                throw new Error(`Unknown diff node type: ${type}`);
        }
    });

    return wrap(lines, depth);
};

export default stylish;
