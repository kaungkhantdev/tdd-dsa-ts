// Can search in sorted array
export default function binarySearch(items: number[], value: number) {
    if (items.length == 0) return -1;
    else {
        let start = 0;
        let end = items.length - 1;
        while (start <= end) {

            let middle = Math.floor((start + end) / 2);

            if (items[middle] == value) {
                return middle;
            } else if (value < items[middle] ) {
                end = middle - 1;
            } else if (value > items[middle]) {
                start = middle + 1;
            }
        }
        return -1;
    }
}