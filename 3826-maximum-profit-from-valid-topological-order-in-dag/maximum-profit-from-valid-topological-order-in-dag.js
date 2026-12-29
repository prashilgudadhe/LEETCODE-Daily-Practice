var maxProfit = function (n, edges, score) {
    const pre = new Array(n).fill(0);
    for (const e of edges) {
        pre[e[1]] |= 1 << e[0];
    }

    const total = 1 << n;
    const f = new Array(total).fill(-1);
    f[0] = 0;

    for (let s = 0; s < total; s++) {
        if (f[s] === -1) {
            continue;
        }
        let pos = popcount(s) + 1;
        for (let v = 0; v < n; v++) {
            if (((s >> v) & 1) === 1 || (s & pre[v]) !== pre[v]) {
                continue;
            }
            const t = s | (1 << v);
            f[t] = Math.max(f[t], f[s] + pos * score[v]);
        }
    }
    return f[total - 1];
};

function popcount(x) {
    let c = 0;
    while (x) {
        x &= x - 1;
        c++;
    }
    return c;
}