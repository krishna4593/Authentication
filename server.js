import app from "./src/app.js"
import config from "./src/config/config.js"
import { connectDb } from "./src/config/db.js"

await connectDb()
const PORT = config.PORT

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})