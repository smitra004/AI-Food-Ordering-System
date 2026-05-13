const app = require("./app")
const connectDatabase = require("./db")

const dotenv = require("dotenv");

dotenv.config({ path: "./config/config.env" })

connectDatabase()

const server = app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
})