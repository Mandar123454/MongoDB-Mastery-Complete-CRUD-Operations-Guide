// MongoDB CRUD Operations Demo
const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

// Connection URI
const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;

// Create a new MongoClient
const client = new MongoClient(uri);

// Utility for consistent logging format
const logSeparator = () => console.log("\n" + "-".repeat(50) + "\n");

// 1. CREATE OPERATIONS
async function createOperations(collection) {
  console.log("STEP 1: CREATE OPERATIONS");
  
  try {
    // Drop collection if it exists (for clean demo)
    try {
      await collection.drop();
      console.log("Dropped existing users collection for clean demo");
    } catch (e) {
      // Collection might not exist yet, that's fine
      console.log("No existing collection to drop");
    }
    
    // Create sample users
    const sampleUsers = [
      { name: "John Doe", email: "john@example.com", age: 30, role: "admin" },
      { name: "Jane Smith", email: "jane@example.com", age: 28, role: "user" },
      { name: "Bob Johnson", email: "bob@example.com", age: 35, role: "user" },
      { name: "Alice Brown", email: "alice@example.com", age: 42, role: "admin" },
      { name: "Charlie Wilson", email: "charlie@example.com", age: 55, role: "user" }
    ];
    
    // Insert multiple documents
    const insertResult = await collection.insertMany(sampleUsers);
    console.log(`${insertResult.insertedCount} documents were inserted`);
    console.log("Inserted IDs:", insertResult.insertedIds);
    
    // Insert a single document
    const singleInsertResult = await collection.insertOne({
      name: "David Miller",
      email: "david@example.com",
      age: 27,
      role: "developer"
    });
    console.log("Inserted single document with ID:", singleInsertResult.insertedId);
    
    return { insertResult, singleInsertResult };
  } catch (error) {
    console.error("Error in CREATE operations:", error);
    throw error;
  }
}

// 2. READ OPERATIONS
async function readOperations(collection) {
  console.log("STEP 2: READ OPERATIONS");
  
  try {
    // Fetch all records
    const allUsers = await collection.find({}).toArray();
    console.log("All users in collection:", allUsers.length);
    console.log(allUsers);
    
    // Query specific data with filters
    console.log("\nUsers with age > 30:");
    const olderUsers = await collection.find({ age: { $gt: 30 } }).toArray();
    console.log(olderUsers);
    
    console.log("\nAdmin users only:");
    const adminUsers = await collection.find({ role: "admin" }).toArray();
    console.log(adminUsers);
    
    // Projection - return only specific fields
    console.log("\nOnly names and emails:");
    const namesAndEmails = await collection.find({}, { projection: { name: 1, email: 1, _id: 0 } }).toArray();
    console.log(namesAndEmails);
    
    // Sorting and pagination
    console.log("\nUsers sorted by age (descending):");
    const sortedUsers = await collection.find({}).sort({ age: -1 }).toArray();
    console.log(sortedUsers);
    
    console.log("\nPagination example (limit 2, skip 2):");
    const paginatedUsers = await collection.find({}).limit(2).skip(2).toArray();
    console.log(paginatedUsers);
    
    return {
      allUsers,
      olderUsers,
      adminUsers,
      namesAndEmails,
      sortedUsers,
      paginatedUsers
    };
  } catch (error) {
    console.error("Error in READ operations:", error);
    throw error;
  }
}

// 3. UPDATE OPERATIONS
async function updateOperations(collection) {
  console.log("STEP 3: UPDATE OPERATIONS");
  
  try {
    // Update a single document
    console.log("\nUpdating Jane's role from user to manager:");
    const updateOneResult = await collection.updateOne(
      { name: "Jane Smith" },
      { $set: { role: "manager" } }
    );
    console.log(`Modified ${updateOneResult.modifiedCount} document`);
    
    // Verify the update
    console.log("\nJane's document after update:");
    const updatedJane = await collection.findOne({ name: "Jane Smith" });
    console.log(updatedJane);
    
    // Update multiple documents
    console.log("\nIncreasing age for all users by 1:");
    const updateManyResult = await collection.updateMany(
      {},
      { $inc: { age: 1 } }
    );
    console.log(`Modified ${updateManyResult.modifiedCount} documents`);
    
    // Verify multiple updates
    console.log("\nAll users after age increase:");
    const usersAfterAgeUpdate = await collection.find({}).toArray();
    console.log(usersAfterAgeUpdate);
    
    return {
      updateOneResult,
      updatedJane,
      updateManyResult,
      usersAfterAgeUpdate
    };
  } catch (error) {
    console.error("Error in UPDATE operations:", error);
    throw error;
  }
}

// 4. DELETE OPERATIONS
async function deleteOperations(collection) {
  console.log("STEP 4: DELETE OPERATIONS");
  
  try {
    // Delete a single document
    console.log("\nDeleting Bob Johnson's document:");
    const deleteOneResult = await collection.deleteOne({ name: "Bob Johnson" });
    console.log(`Deleted ${deleteOneResult.deletedCount} document`);
    
    // Delete multiple documents
    console.log("\nDeleting all users older than 50:");
    const deleteManyResult = await collection.deleteMany({ age: { $gt: 50 } });
    console.log(`Deleted ${deleteManyResult.deletedCount} document(s)`);
    
    // Verify the remaining documents
    console.log("\nRemaining users after deletions:");
    const remainingUsers = await collection.find({}).toArray();
    console.log(remainingUsers);
    
    // Count documents to confirm
    const count = await collection.countDocuments();
    console.log(`\nRemaining document count: ${count}`);
    
    return {
      deleteOneResult,
      deleteManyResult,
      remainingUsers,
      count
    };
  } catch (error) {
    console.error("Error in DELETE operations:", error);
    throw error;
  }
}

// Main function to run all operations
async function run() {
  try {
    // Connect to the MongoDB server
    await client.connect();
    console.log("Connected successfully to MongoDB server");
    
    // Get database and collection references
    const db = client.db(dbName);
    const usersCollection = db.collection("users");
    
    // Run all operations
    logSeparator();
    await createOperations(usersCollection);
    
    logSeparator();
    await readOperations(usersCollection);
    
    logSeparator();
    await updateOperations(usersCollection);
    
    logSeparator();
    await deleteOperations(usersCollection);
    
    logSeparator();
    console.log("CRUD operations completed successfully!");
    
    // Uncomment to drop the collection at the end
    // await usersCollection.drop();
    // console.log("Collection dropped successfully");
    
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    // Close the connection
    await client.close();
    console.log("MongoDB connection closed");
  }
}

// Run the async function
if (require.main === module) {
  run().catch(console.error);
}

// Export functions for potential reuse
module.exports = {
  createOperations,
  readOperations,
  updateOperations,
  deleteOperations
};
