import axios from "axios";

const url = 'http://localhost:8000/';

export const addUser = async (data) => {
  try {
        await axios.post(`${url}/add`,data)
    }
   catch (error) {
    console.log("Error while calling addUser API", error.message);
  }
}