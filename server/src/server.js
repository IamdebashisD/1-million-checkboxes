import "dotenv/config"
import http from "node:http"
import { createExpressServer } from "./app.js"


async function main() {
    try {
            
        const PORT = process.env.PORT || 5000

        const server = http.createServer(createExpressServer())

        server.listen(PORT, (req, res) => {
            console.log(`Http server is running on post ${PORT}`)
        })
    } catch (error) {
        console.log(`Error starting http server`)
        process.exit(1)
    }
}

main()