const fetchData = async () => {
    return await new Promise(resolve => resolve('peanut butter'))
}

describe("7 Promises test", () => {
    test('the data is peanut butter', () => {
        return fetchData().then(
            data => expect(data).toEqual('peanut butter')
        )
    })
})