require('dotenv').config()
const express = require('express')
const {MongoClient, ServerApiVersion, ObjectId} = require('mongodb')
const cors = require('cors')
const app = express()
const port = 5000

app.use(cors())
app.use(express.json())


const uri = `mongodb+srv://${process.env.USER_NAME}:${process.env.USER_PASSWORD}@cluster0.bki3sjk.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function Run() {
    try{
        await client.connect();

        const taskCollection = client.db('TaskCollection').collection('allTask')

        app.get('/allTask', async(req, res)=>{
            const result = await taskCollection.find().toArray()
            res.send(result)
        })

        app.get('/allTask/:id', async(req, res)=>{
            const paraid = req.params.id;
            const filter = {_id: new ObjectId(paraid)}
            const result = await taskCollection.findOne(filter)
            res.send(result)
        })

        app.post('/allTask', async(req, res)=>{
            const data = req.body;
            const result = await taskCollection.insertOne(data)
            res.send(result)
        })

        app.patch('/allTask/:id', async(req, res)=>{
            const id = req.params.id;
            const filtId = {_id: new ObjectId(id)}
            const data = req.body;
            const updateData = {
                $set:{
                    title: data.title,
                    category: data.category,
                    dateAll: data.dateAll,
                    description: data.description,
                    budget: data.budget
                }
            }
            const result = await taskCollection.updateOne(filtId, updateData)
            res.send(result)
        })

        app.delete('/allTask/:id', async(req, res)=>{
            const id = req.params.id;
            const objId = {_id: new ObjectId(id)}
            const result = await taskCollection.deleteOne(objId)
            res.send(result)
        })

        // await client.db("admin").command({ ping: 1 });
        // console.log("Pinged your deployment. You successfully connected to MongoDB!");

    }
    finally{

    }
}
Run().catch(console.dir)

app.get('/', (req, res)=>{
    res.send('Freelance Task Server Run')
})

app.listen(port, ()=>{
    console.log(`Server Run On Port ${port}`);
})

