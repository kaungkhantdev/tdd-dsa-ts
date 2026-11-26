import axios from "axios";

export default class Users {
    static async all() {
        const response = await axios.get("/users.json");
        return response.data;
    }
}