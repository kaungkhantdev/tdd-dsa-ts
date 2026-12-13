// time complexity - O(n)
export default function linearSearch(items: number[], value: number)
{
    if (items.length === 0) return -1;
    else {
        for (let i = 0; i < items.length; i++)
        {
            if (items[i] === value)
                return i;
        }
        return -1;
    }
}