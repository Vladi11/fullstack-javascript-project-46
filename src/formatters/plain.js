const formatValue = (value) => {
    if (value !== null && typeof value === 'object') {
        return '[complex value]';
    }

    return typeof value === 'string' ? `'${value}'` : String(value);
};

const collectLines = (diff, parentPath = []) =>
    diff.flatMap(({ key, type, value, oldValue, newValue, children }) => {
        const path = [...parentPath, key];
        const property = `Property '${path.join('.')}'`;

        switch (type) {
            case 'nested':
                return collectLines(children, path);
            case 'added':
                return `${property} was added with value: ${formatValue(value)}`;
            case 'removed':
                return `${property} was removed`;
            case 'changed':
                return `${property} was updated. From ${formatValue(oldValue)} to ${formatValue(newValue)}`;
            case 'unchanged':
                return [];
            default:
                throw new Error(`Unknown diff node type: ${type}`);
        }
    });

const plain = (diff) => collectLines(diff).join('\n');

export default plain;
