export default function bubbleSort(items: number[]) {
    if (items.length < 2) return items;
    else {
        for (let i = 0; i < items.length - 1; i++) {
            let smallest = i;
            for (let j = i + 1; j < items.length; j++) {
                if (items[smallest] > items[j]) smallest = j;
            }

            let temp = items[i];
            items[i] = items[smallest];
            items[smallest] = temp;
        }
    }
}