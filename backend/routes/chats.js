import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js";

const router = express.Router();

//test
router.post("/test", async(req, res) => {
    try {
        const thread = new Thread({
            threadId: "abc",
            title: "Testing New Thread2"
        });

        const response = await thread.save();
        res.send(response);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to save in DB"});
    }
});

//Get all threads
router.get("/thread", async(req, res) => {
    try {
        const threads = await Thread.find({}).sort({updatedAt: -1});
        //descending order of updatedAt...most recent data on top
        res.json(threads);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch threads"});
    }
});

router.get("/thread/:threadId", async(req, res) => {
    const {threadId} = req.params;

    try {
        const thread = await Thread.findOne({threadId});

        if(!thread) {
            res.status(404).json({error: "Thread not found"});
        }

        res.json(thread.messages);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch chat"});
    }
});

router.delete("/thread/:threadId", async (req, res) => {
    const {threadId} = req.params;

    try {
        const deletedThread = await Thread.findOneAndDelete({threadId});

        if(!deletedThread) {
            res.status(404).json({error: "Thread not found"});
        }

        res.status(200).json({success : "Thread deleted successfully"});

    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to delete thread"});
    }
});

router.post("/chat", async(req, res) => {
    const {threadId, message} = req.body;
    const cleanMessage = message?.trim();
    if(!threadId || !cleanMessage) return res.status(400).json({error: "A message is required"});
    try {
        await Thread.findOneAndUpdate(
            {threadId},
            {$setOnInsert: {title: cleanMessage.slice(0, 80)}, $push: {messages: {role: "user", content: cleanMessage}}},
            {upsert: true, new: true}
        );
        const assistantReply = await getOpenAIAPIResponse(cleanMessage);
        await Thread.findOneAndUpdate({threadId}, {$push: {messages: {role: "assistant", content: assistantReply}}});
        res.json({reply: assistantReply});
    } catch(err) {
        console.error("Chat request failed:", err.message);
        res.status(500).json({error: "Unable to complete the chat request"});
    }
});




export default router;
