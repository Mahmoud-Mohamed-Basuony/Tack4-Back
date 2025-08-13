const mongodb = require("mongodb")

const mongoClient = mongodb.MongoClient
const url = "mongodb://127.0.0.1:27017"
const dbname = "task-4"

mongoClient.connect(url , (error , data)=>{
    if(error){
        return console.log("Error connecting to MongoDB:")
    }

    const db = data.db(dbname)

    //////////////////////////////////////////////////////////////////////////////////////

    db.collection("users").insertOne({
        name : "Mahmoud",
        age : 30,
        city : "Cairo"
    }, (error, result) => {
        if (error) {
            return console.log("Error inserting document:")
        }
        console.log("Document inserted successfully:", result)
    })

/////////////////////////////////////////////////////////////////////////////////////////////

     db.collection("users").insertOne({
        name : "Ali",
        age : 30,
        city : "Cairo"
    }, (error, result) => {
        if (error) {
            return console.log("Error inserting document:")
        }
        console.log("Document inserted successfully:", result)
    })

    //////////////////////////////////////////////////////////////////////////////////////////


    db.collection("users").insertMany([{
        name : "Ahmed",
        age : 20,
        city : "Cairo"
    },
    {
        name : "Sara",
        age : 25,
        city : "Cairo"
    },
    {
        name : "Hassan",
        age : 28,
        city : "Cairo"
    },
    {
        name : "Fatima",
        age : 22,
        city : "Cairo"
    },
    {
        name : "Omar",
        age : 30,
        city : "Cairo"
    },
    {
        name : "Laila",
        age : 27,
        city : "Cairo"
    },
    {
        name : "Youssef",
        age : 27,
        city : "Alix"
    },
    {
        name : "Zain",
        age : 27,
        city : "Alix"
    },
    {
        name : "Amina",
        age : 27,
        city : "mansora"
    },
    {
        name : "Huda",
        age : 27,
        city : "mansora"
    }

], (error, result) => {
        if (error) {
            return console.log("Error inserting document:")
        }
        console.log("Document inserted successfully:", result.insertedCount)
    })

////////////////////////////////////////////////////////////////////////////////////////////////////

    db.collection("users").find({age : 27}).toArray((error, result) => {
        if (error) {
            return console.log("Error finding documents:")
        }
        console.log("Documents found successfully:", result)
    })

//////////////////////////////////////////////////////////////////////////////////////////////////

     db.collection("users").find({age : 27}).limit(4).toArray((error, result) => {
        if (error) {
            return console.log("Error finding documents:")
        }
        console.log("Documents found successfully:", result)
    })


    ///////////////////////////////////////////////////////////////////////////////////////////

 db.collection("users").find({}).limit(4).toArray((error, result) => {
        if (error) {
            return console.log("Error finding documents:")
        }

        result.forEach((user) => {

            db.collection("users").updateOne( {_id : user._id } , {
        $set : {
            name : "omar"
        }
    }).then((result) => {
        console.log("Documents updated successfully:", result.modifiedCount)
    }).catch((error) => {
        console.log("Error updating documents:", error)
    })

        })

    })

    ///////////////////////////////////////////////////////////////////////////////////

    

 db.collection("users").find({}).limit(4).toArray((error, result) => {
        if (error) {
            return console.log("Error finding documents:")
        }

        result.forEach((user) => {

            db.collection("users").updateOne( {_id : user._id } , {
        $inc : {
            age : 1
        }
    }).then((result) => {
        console.log("Documents updated successfully:", result.modifiedCount)
    }).catch((error) => {
        console.log("Error updating documents:", error)
    })

        })

    })

///////////////////////////////////////////////////////////////////////////////////////////////////////////

db.collection("users").updateMany({} , {
    $inc : {
        age : 10
    }
} , (error, result) => {
    if (error) {
        return console.log("Error updating documents:", error)
    }
    console.log("Documents updated successfully:", result.modifiedCount)
})

/////////////////////////////////////////////////////////////////////////////////////////////////////////


db.collection("users").deleteMany({age : 41} , (error, result) => {
    if (error) {
        return console.log("Error deleting documents:", error)
    }
    console.log("Documents deleted successfully:", result.deletedCount)
})



})
