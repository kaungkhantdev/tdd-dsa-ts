import axios from "axios";
import Users from "./users.ts";

jest.mock("axios");
const mockedAxios = jest.mocked(axios);

describe("4 MockingModule test", () => {
    test("should fetch users", async () => {
        const users = [{ name: "Bob" }];
        const resp = { data: users };

        mockedAxios.get.mockResolvedValue(resp);

        const data = await Users.all();

        expect(data).toEqual(users);
        expect(mockedAxios.get).toHaveBeenCalledTimes(1);
    });
});