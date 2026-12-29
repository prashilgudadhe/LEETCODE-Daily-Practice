var matchReplacement = function (s, sub, mappings) {
    const n = s.length;
    const m = sub.length;
    const mapping = new Map();
    for (const p of mappings) {
        if (!mapping.has(p[0])) {
            mapping.set(p[0], new Set());
        }
        mapping.get(p[0]).add(p[1]);
    }
    for (let i = 0; i < n - m + 1; i++) {
        for (let j = 0; j < m; j++) {
            if (s[i + j] !== sub[j] && !mapping.get(sub[j])?.has(s[i + j])) {
                break;
            }
            if (j === m - 1) {
                return true;
            }
        }
    }
    return false;
};