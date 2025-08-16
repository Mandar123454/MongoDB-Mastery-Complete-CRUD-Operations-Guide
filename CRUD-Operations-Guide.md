# MongoDB CRUD Operations Guide

This document provides a comprehensive guide to MongoDB CRUD operations with examples and explanations.

## 1. Create Operations

### Creating a Database and Collection

MongoDB creates databases and collections automatically when you first store data in them.

```javascript
// Connect to MongoDB
const { MongoClient } = require('mongodb');
const uri = "mongodb://localhost:27017/";
const client = new MongoClient(uri);

async function createCollection() {
  try {
    await client.connect();
    const db = client.db("mern_app");  // Creates database if it doesn't exist
    const collection = db.collection("users");  // Creates collection if it doesn't exist
    console.log("Database and collection created!");
    return collection;
  } catch (e) {
    console.error(e);
  }
}
```

### Inserting Documents

#### Insert a Single Document

```javascript
async function insertOneUser(collection) {
  try {
    const result = await collection.insertOne({
      name: "John Doe", 
      email: "john@example.com",
      age: 30, 
      role: "admin"
    });
    console.log(`Document inserted with ID: ${result.insertedId}`);
    return result;
  } catch (e) {
    console.error(e);
  }
}
```

#### Insert Multiple Documents

```javascript
async function insertManyUsers(collection) {
  try {
    const result = await collection.insertMany([
      { name: "Jane Smith", email: "jane@example.com", age: 28, role: "user" },
      { name: "Bob Johnson", email: "bob@example.com", age: 35, role: "user" },
      { name: "Alice Brown", email: "alice@example.com", age: 42, role: "admin" },
      { name: "Charlie Wilson", email: "charlie@example.com", age: 55, role: "user" }
    ]);
    console.log(`${result.insertedCount} documents were inserted`);
    return result;
  } catch (e) {
    console.error(e);
  }
}
```

## 2. Read Operations

### Fetch All Documents

```javascript
async function findAllUsers(collection) {
  try {
    const cursor = collection.find({});
    const results = await cursor.toArray();
    console.log(`Found ${results.length} documents`);
    console.log(results);
    return results;
  } catch (e) {
    console.error(e);
  }
}
```

### Query with Filters

```javascript
async function findUsersWithFilters(collection) {
  try {
    // Find users with age greater than 30
    const olderUsers = await collection.find({ age: { $gt: 30 } }).toArray();
    console.log(`Found ${olderUsers.length} users with age > 30`);
    console.log(olderUsers);
    
    // Find users with role "admin"
    const adminUsers = await collection.find({ role: "admin" }).toArray();
    console.log(`Found ${adminUsers.length} admin users`);
    console.log(adminUsers);
    
    return { olderUsers, adminUsers };
  } catch (e) {
    console.error(e);
  }
}
```

### Using Projections

```javascript
async function findWithProjection(collection) {
  try {
    // Return only name and email fields, exclude _id
    const result = await collection.find({}, { projection: { name: 1, email: 1, _id: 0 } }).toArray();
    console.log("Names and emails only:");
    console.log(result);
    return result;
  } catch (e) {
    console.error(e);
  }
}
```

### Sorting and Pagination

```javascript
async function sortAndPaginate(collection) {
  try {
    // Sort by age in descending order
    const sortedResults = await collection.find({}).sort({ age: -1 }).toArray();
    console.log("Users sorted by age (descending):");
    console.log(sortedResults);
    
    // Implement pagination - limit to 2 results, skip the first 2
    const paginatedResults = await collection.find({}).limit(2).skip(2).toArray();
    console.log("Page 2 results (2 per page):");
    console.log(paginatedResults);
    
    return { sortedResults, paginatedResults };
  } catch (e) {
    console.error(e);
  }
}
```

## 3. Update Operations

### Update a Single Document

```javascript
async function updateOneUser(collection) {
  try {
    // Update a user's role from "user" to "admin"
    const result = await collection.updateOne(
      { name: "Jane Smith" },
      { $set: { role: "admin" } }
    );
    console.log(`Updated ${result.modifiedCount} document`);
    
    // View the updated document
    const updatedUser = await collection.findOne({ name: "Jane Smith" });
    console.log("Updated user:", updatedUser);
    
    return { result, updatedUser };
  } catch (e) {
    console.error(e);
  }
}
```

### Update Multiple Documents

```javascript
async function updateManyUsers(collection) {
  try {
    // Increase age by 1 for all users
    const result = await collection.updateMany(
      {}, 
      { $inc: { age: 1 } }
    );
    console.log(`Updated ${result.modifiedCount} documents`);
    
    // View all users after update
    const usersAfterUpdate = await collection.find({}).toArray();
    console.log("All users after age increase:");
    console.log(usersAfterUpdate);
    
    return { result, usersAfterUpdate };
  } catch (e) {
    console.error(e);
  }
}
```

## 4. Delete Operations

### Delete a Single Document

```javascript
async function deleteOneUser(collection) {
  try {
    const result = await collection.deleteOne({ name: "Bob Johnson" });
    console.log(`Deleted ${result.deletedCount} document`);
    return result;
  } catch (e) {
    console.error(e);
  }
}
```

### Delete Multiple Documents

```javascript
async function deleteManyUsers(collection) {
  try {
    const result = await collection.deleteMany({ age: { $gt: 50 } });
    console.log(`Deleted ${result.deletedCount} documents`);
    
    // Check remaining documents
    const remainingUsers = await collection.find({}).toArray();
    console.log(`Remaining users: ${remainingUsers.length}`);
    console.log(remainingUsers);
    
    return { result, remainingUsers };
  } catch (e) {
    console.error(e);
  }
}
```

### Drop a Collection

```javascript
async function dropCollection(collection) {
  try {
    const result = await collection.drop();
    console.log("Collection dropped successfully");
    return result;
  } catch (e) {
    console.error(e);
  }
}
```

## Complete Example

Here's how you would run all these operations in sequence:

```javascript
async function runCRUDOperations() {
  let client;
  try {
    // Connection
    client = new MongoClient("mongodb://localhost:27017/");
    await client.connect();
    const db = client.db("mern_app");
    const collection = db.collection("users");
    
    // Create
    await insertOneUser(collection);
    await insertManyUsers(collection);
    
    // Read
    await findAllUsers(collection);
    await findUsersWithFilters(collection);
    await findWithProjection(collection);
    await sortAndPaginate(collection);
    
    // Update
    await updateOneUser(collection);
    await updateManyUsers(collection);
    
    // Delete
    await deleteOneUser(collection);
    await deleteManyUsers(collection);
    
    // Optional: Drop collection
    // await dropCollection(collection);
    
    console.log("All CRUD operations completed successfully!");
    
  } catch (e) {
    console.error("An error occurred:", e);
  } finally {
    // Close the connection
    if (client) await client.close();
    console.log("MongoDB connection closed");
  }
}

// Run the operations
runCRUDOperations().catch(console.error);
```

## Using MongoDB Compass

You can also perform these operations using MongoDB Compass, a graphical user interface for MongoDB:

1. **Create Collection**:
   - Open MongoDB Compass
   - Connect to your server
   - Create a new database named "mern_app"
   - Create a new collection named "users"
   - Use "Add Data" to insert documents

2. **Read Data**:
   - Use the Filter box to query data: `{ age: { $gt: 30 } }`
   - Use the Options tab to sort and project fields
   
3. **Update Data**:
   - Select a document
   - Click "Edit Document"
   - Modify fields and save
   
4. **Delete Data**:
   - Select a document
   - Click "Delete Document"
   - Or use a filter to delete multiple documents

## Key Insights and Best Practices

1. **Schema Design**: Though MongoDB is schema-less, plan your document structure for consistency.
2. **Indexing**: Create indexes on frequently queried fields to improve performance.
3. **Atomic Operations**: Use MongoDB's atomic operations like `$inc`, `$set` for reliable updates.
4. **Bulk Operations**: Use bulk operations for better performance when working with many documents.
5. **Data Validation**: Consider using validation rules to enforce data quality.
6. **Error Handling**: Always implement proper error handling for your database operations.
7. **Connection Management**: Reuse connections with a connection pool rather than creating new ones.
8. **Pagination**: Always paginate large result sets to improve performance.
