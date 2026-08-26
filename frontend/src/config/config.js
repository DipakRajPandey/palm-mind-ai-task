import dotenv from "dotenv"
dotenv.config()

const config={
    apiUrl:process.env.APIURL||""
}
export default config