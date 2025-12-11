const express = require("express")
const Song = require("./models/song")
var cors = require("cors")
const port = process.env.PORT || 8080
const app = express()
app.use(cors())
const bodyParser = require('body-parser')
const jwt = requre('jwt-simple')
//we are also going to use another express feature called .json() that allows use to parse HTTP requests with json data
//this is needed when we are splitting our front and backends
app.use(express.json())

//create an instance for routing our url
const router = express.Router()
const secret = "supersecret"

router.post("/user",async(req,res)=>{
    if(!req.body.username || !req.body.password){
        res.status(400).json({error: "Missing username or password"})
    }
})

 const newUser = await new User({
    username: req.body.username,
    password:req.body.password,
    status: req.body.status
})
try{
    await newUser.save()
    res.status(201)
}catch(err){
    console.log(err)
}

//grab all items in db
router.get("/songs", async(req,res) =>{
    //exception handling..like if else but will try to do something and if it fails gives the user an error
    try{
        const songs = await Song.find({})
        res.send(songs)
        console.log(songs)
    }
    catch (err){
        console.log(err)
    }
})

//if i want to grab a single song i can use the query parameters to do so....
//i am going to use what we call a router parameter to say that 'hey backend, this part of the url can change and will be grabbed from the front end'
router.get("/songs/:id", async(req,res) =>{
    try{
        const song = await Song.findById(req.params.id)
        res.json(song)
    }
    catch(err){
        res.status(400).send(err)

    }
})

router.post("/auth", async(req,res){
    if(!req.body.username || !req.body.password){
        res.status(400).json({error: "Missing username or password"})
        return
})
    await user.findOne({username: req.body.username}, function(err,user){
        if(err){
            res.status(400).send(err)
        
        else if(!user){
            res.status(401).json({error: "Invalid username or password"})
        }}else{
            if(user.password != req.body.password){
                res.status(401).json({error: "bad password"})
        }else{
            username2 = user.username
            const token = jwt.encode({username: user.username},secret)
            const auth = 1

            //respond with the token
            res.json({
                username2,
                token: token,
                auth: auth
            })
        }
    })
}

router.get("/status", async(req,res)=>{
    if(!req.headers["x-auth"]){
        return res.status(401.json({error: "missing x-auth"}))

    }
})

const token = req.headers["x-auth"]
try{
    const decoded = jwt.decode(token,secret)

    let Users = User.find({},"username status")
    res.json(Users)
}catch(ex){
    res.status(401).json({error: "invalid jwt"})
}

//update or edit a song we need an existing record and update it based on an id
router.put("/songs/:id", async(req,res) =>{
    //first we need to find and update the song from the front end
    //we can use this by passing ids and then putting the information in the form and then changing it
    //so we will grab the form data and then take that form data and update it
    try{
        const song = req.body
        await Song.updateOne({_id: song._id})
        res.sendStatus(204)
    }
    catch(err){
        res.status(400).send(err)

    }
})

//delete a song
//update or edit a song we need an existing record and update it based on an id
router.delete("/delete/:id", async(req,res) =>{
    //first we need to find and update the song from the front end
    //we can use this by passing ids and then putting the information in the form and then changing it
    //so we will grab the form data and then take that form data and update it
    try{
       
        const result = await Song.deleteOne({_id: req.params.id})
        if (result.deletedCount === 0){
            res.sendStatus(404)
        }
        else{
            res.sendStatus(204)
        }
    }
    catch(err){
        res.status(400).send(err)

    }
})




//to add a song we are going to eventually get it from a form...
//for now we will use thunderclient,flashpost,  or postman to test the ability to make a song
//when we send a song to the backend, it will be in the form of a post request
//the data we be located in the request body
router.post("/songs", async(req,res) =>{
    try{
        const song = await new Song(req.body)
        //save the song using mongo save()
        await song.save()
        //we are going to send a response back that says ok and the song in json form
        res.status(201).json(song)
        console.log(song)
    }
    catch{
        //send a 400 error code with the error message
        res.status(400).send(err)
    }
})

//usually all api calls if they are just an api and not dealing with the front end, the url often begins with api/
app.use("/api", router)

const PORT = process.env.PORT || 3000
//listen for requests
app.listen(PORT,()=>{
    console.log("Listening")
})