import dotenv from "dotenv"
dotenv.config()

const config={
    port:process.env.PORT||"",
    jwtsecret:process.env.JWTSECRET||"",
    dbUrl:process.env.DATABASEURL||""
}
export default config