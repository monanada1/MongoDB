const { MongoClient, ObjectId } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017"; // local MongoDB
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB ✅");

    const db = client.db("myDatabase");
    const users = db.collection("users");

  
    const user1 = await users.insertOne({
      name: "Mona",
      age: 23,
      city: "Cairo",
    });

    const user2 = await users.insertOne({
      name: "Ali",
      age: 30,
      city: "Alexandria",
    });

    console.log("Inserted IDs:");
    console.log(user1.insertedId);
    console.log(user2.insertedId);


    const manyUsers = await users.insertMany([
      { name: "User1", age: 27, city: "Cairo" },
      { name: "User2", age: 27, city: "Giza" },
      { name: "User3", age: 27, city: "Tanta" },
      { name: "User4", age: 27, city: "Luxor" },
      { name: "User5", age: 27, city: "Aswan" },
      { name: "User6", age: 22, city: "Cairo" },
      { name: "User7", age: 24, city: "Giza" },
      { name: "User8", age: 29, city: "Alex" },
      { name: "User9", age: 31, city: "Mansoura" },
      { name: "User10", age: 26, city: "Zagazig" },
    ]);

    console.log("Inserted count:", manyUsers.insertedCount);


    const age27Users = await users.find({ age: 27 }).toArray();
    console.log("Users with age 27:");
    console.log(age27Users);

    
    const limitedUsers = await users
      .find({ age: 27 })
      .limit(3)
      .toArray();

    console.log("First 3 users with age 27:");
    console.log(limitedUsers);


    const foundUser = await users.findOne({
      _id: user1.insertedId,
    });

    console.log("Found user by ID:");
    console.log(foundUser);

   
    const count = await users.countDocuments({ age: 27 });
    console.log("Count of users age 27:", count);

    const updateOneResult = await users.updateOne(
      { _id: user1.insertedId },
      {
        $set: { name: "Mona Updated" },
        $inc: { age: 1 },
      }
    );

    console.log("updateOne modified:", updateOneResult.modifiedCount);

  
    const updateManyResult = await users.updateMany(
      {},
      { $inc: { age: 5 } }
    );

    console.log("updateMany modified:", updateManyResult.modifiedCount);

    const deleteOneResult = await users.deleteOne({
      _id: user2.insertedId,
    });

    console.log("deleteOne deleted:", deleteOneResult.deletedCount);

    
    const deleteManyResult = await users.deleteMany({
      age: { $gt: 30 },
    });

    console.log("deleteMany deleted:", deleteManyResult.deletedCount);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
    console.log("Connection closed ");
  }
}

run();
