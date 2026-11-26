const fetchDataCallBack = (callback) => {
    setTimeout(() => {
        callback(null, 'peanut butter');
    }, 100);
};


describe("9 Callbacks test", () => {
    test("the data is peanut butter", done => {
        function callback(error, data) {
            if(error) done(error)
            try {
                expect(data).toBe('peanut butter');
                done();
            } catch (error) {
                done(error);
            }
        }
        fetchDataCallBack(callback)
    })
})