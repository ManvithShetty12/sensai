import { Inngest } from "inngest";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "sensai",
    name:"Sensai",
    // how this works and tell me is this are the reserved keywords
    credentials:{
        gemini:{
            apikey:process.env.GEMINI_API_KEY,
        }
    }
 });