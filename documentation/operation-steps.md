# MongoDB CRUD Operations Steps

This document contains steps for performing MongoDB CRUD operations.

## MongoDB Compass - Creating a Database and Collection

**Steps to create a database and collection:**
1. Open MongoDB Compass and connect to your MongoDB server
2. Click "Create Database" button
3. Enter "mern_app" as the database name
4. Enter "users" as the collection name
5. Click "Create Database" to confirm

## Inserting Documents

**Steps to insert a document:**
1. Select the "users" collection in MongoDB Compass
2. Click "Add Data" and select "Insert Document"
3. Enter document data in JSON format:
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "age": 30,
     "role": "admin"
   }
   ```
4. Click "Insert" to add the document to the collection

## Reading Data

### Fetch All Documents

**Steps to fetch all documents:**
1. Select the "users" collection in MongoDB Compass
2. The documents will automatically be displayed in the main view
3. You can change the view between Table, JSON, and Tree views

### Query with Filters

**Steps to filter documents:**
1. In the Filter box at the top, enter a query like:
   ```json
   { "age": { "$gt": 30 } }
   ```
2. Press Enter or click "Find" to execute the query
3. Only documents matching the filter will be displayed

### Using Projections

**Steps to use projections:**
1. Click on "Options" next to the Filter box
2. In the Project field, enter:
   ```json
   { "name": 1, "email": 1, "_id": 0 }
   ```
3. Click "Find" to execute the query with projection
4. Only the specified fields will be displayed in the results

## Updating Documents

### Update a Single Document

**Steps to update a single document:**
1. Find the document you want to update in the collection
2. Click the Edit button (pencil icon)
3. Modify the fields you want to change (e.g., change "role" from "user" to "manager")
4. Click "Update" to save changes

### Update Multiple Documents

**Steps to update multiple documents:**
1. Click on "Aggregations" at the top of the collection view
2. Create a pipeline with an update stage:
   ```json
   [
     {
       "$set": {
         "age": { "$add": ["$age", 1] }
       }
     }
   ]
   ```
3. Click "Update" to apply the changes to all matching documents

## Deleting Documents

### Delete a Single Document

**Steps to delete a single document:**
1. Find the document you want to delete
2. Click the Delete button (trash icon)
3. Confirm the deletion in the dialog that appears

### Delete Multiple Documents

**Steps to delete multiple documents:**
1. Create a filter that matches the documents you want to delete:
   ```json
   { "age": { "$gt": 50 } }
   ```
2. Click "Find" to verify the matching documents
3. Click "Delete" button that appears at the top
4. Confirm the deletion in the dialog

## Terminal Output Examples

### Create Operations

```
STEP 1: CREATE OPERATIONS
Dropped existing users collection for clean demo
5 documents were inserted
Inserted IDs: {
  '0': new ObjectId("60f854a40c4d4f3e6c6c2c1a"),
  '1': new ObjectId("60f854a40c4d4f3e6c6c2c1b"),
  '2': new ObjectId("60f854a40c4d4f3e6c6c2c1c"),
  '3': new ObjectId("60f854a40c4d4f3e6c6c2c1d"),
  '4': new ObjectId("60f854a40c4d4f3e6c6c2c1e")
}
Inserted single document with ID: new ObjectId("60f854a40c4d4f3e6c6c2c1f")
```

### Read Operations

```
STEP 2: READ OPERATIONS
All users in collection: 6
[
  {
    _id: new ObjectId("60f854a40c4d4f3e6c6c2c1a"),
    name: 'John Doe',
    email: 'john@example.com',
    age: 30,
    role: 'admin'
  },
  {
    _id: new ObjectId("60f854a40c4d4f3e6c6c2c1b"),
    name: 'Jane Smith',
    email: 'jane@example.com',
    age: 28,
    role: 'user'
  },
  ...
]

Users with age > 30:
[
  {
    _id: new ObjectId("60f854a40c4d4f3e6c6c2c1c"),
    name: 'Bob Johnson',
    email: 'bob@example.com',
    age: 35,
    role: 'user'
  },
  {
    _id: new ObjectId("60f854a40c4d4f3e6c6c2c1d"),
    name: 'Alice Brown',
    email: 'alice@example.com',
    age: 42,
    role: 'admin'
  },
  ...
]
```

### Update Operations

```
STEP 3: UPDATE OPERATIONS

Updating Jane's role from user to manager:
Modified 1 document

Jane's document after update:
{
  _id: new ObjectId("60f854a40c4d4f3e6c6c2c1b"),
  name: 'Jane Smith',
  email: 'jane@example.com',
  age: 28,
  role: 'manager'
}

Increasing age for all users by 1:
Modified 6 documents
```

### Delete Operations

```
STEP 4: DELETE OPERATIONS

Deleting Bob Johnson's document:
Deleted 1 document

Deleting all users older than 50:
Deleted 1 document(s)

Remaining users after deletions:
[
  {
    _id: new ObjectId("60f854a40c4d4f3e6c6c2c1a"),
    name: 'John Doe',
    email: 'john@example.com',
    age: 31,
    role: 'admin'
  },
  ...
]

Remaining document count: 4
```

*Note: These are example screenshots. In a real project implementation, you would replace these with actual screenshots from your MongoDB instance.*
