// import config from "../config/config"
import axios from "axios";

const apiUrl="http://localhost:8080"
export const login = async (data) => {
  return await axios.post(`${apiUrl}/api/auth/login`, data);
};

export const signup = async (data) => {
  return await axios.post(`${apiUrl}/api/auth/register`, data);
};


export const totalUser=async()=>{
  return await axios.get(`${apiUrl}/api/user/alluser`)
}
export const totalMessage=async()=>{
  return await axios.get(`${apiUrl}/api/message/allMessage`)
}

export const sendMessage=async(data)=>{
  console.log(data)

 return await axios.post(`${apiUrl}/api/message/send/${data.sender}`,{ message: data.content })
}