export default function generateRandomArray(size: number)
{
    let arr: number[] = [];
    for (let i = 0; i < size; i++)
    {
        arr[i] = Math.floor(Math.random() * size - 50);
    }
    return arr;
}