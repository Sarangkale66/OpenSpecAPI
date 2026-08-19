import createApp  from "./app.js"
import env from "./config/env.js";
import connectMongo from "./config/mongodb.js"

const app = createApp();

connectMongo()
.then(()=>{
    app.listen(env.PORT,()=>{
        console.log(`server running on http://localhost:${env.PORT}`)
    });
})
