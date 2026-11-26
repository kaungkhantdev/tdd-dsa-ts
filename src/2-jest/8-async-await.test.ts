const fetchDataTwo = async () => 'peanut butter';
const fetchDataTwoError = async () => {
    throw new Error('Error Peanut butter')
};


describe('8 Async await test', () => {
    test('the data is peanut butter', async () => {
        const data = await fetchDataTwo();
        expect(data).toEqual('peanut butter');
    })

    test('the fetch fails with an error', async () => {
        expect.assertions(1);
        try {
            await fetchDataTwoError();
        } catch (error) {
            expect(error.message).toMatch('Error Peanut butter')
        }
    })

    test('the data is peanut butter', async () => {
        await expect(fetchDataTwo()).resolves.toBe('peanut butter')
    })

    test('the fetch fails with an error', async () => {
        await expect(fetchDataTwoError()).rejects.toThrow('Error Peanut butter')
    })
})