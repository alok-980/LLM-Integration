import dotenv from "dotenv"
dotenv.config()

import { ChatGroq } from "@langchain/groq"
import rl from "readline/promises"
import { stdin, stdout } from "process"

const readLine = rl.createInterface({
    input: stdin,
    output: stdout
})

// Instantiation
// Now we can instantiate our model object and generate chat completions:
const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
})


// Invocation
// const aiMsg = await llm.invoke("Hey, how are you.")
// aiMsg
// console.log(aiMsg.content)

while (true) {
    let userInput = await readLine.question("Enter your message: ")

    const response = await llm.stream([
        {
            role: "user",
            content: userInput
        }
    ])

    for await (const chunk of response) {
        // console.log(chunk.content)
        process.stdout.write(chunk.content)
    }

    process.stdout.write("\n")
}