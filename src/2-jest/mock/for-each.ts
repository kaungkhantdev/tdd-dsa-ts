export function forEach(items: number[], callback: Function) {
    for (const item of items) {
        callback(item);
    }
}