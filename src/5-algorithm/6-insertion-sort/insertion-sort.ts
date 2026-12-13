export default function insertionSort(items: number[]) {
    if ( items.length < 2) return items;
    else {
        for (let i = 0; i < items.length; i++) {
            let key = items[i];
            let j = i - 1;
            while(key < items[j] && j >= 0) {
                items[j + 1] = items[j];
                j--;
            }

            items[j + 1] = key;
        }
    }
}