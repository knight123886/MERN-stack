const { MongoClient } = require('mongodb');

// Connection URL
const url = 'mongodb://localhost:27017/';
const dbName = '5thsemISE';

MongoClient.connect(url, function(err, client) {
  if (err) {
    console.error('An error occurred connecting to MongoDB:', err);
    return;
  }

  console.log("Successfully connected to MongoDB.");

  const db = client.db(dbName);
  
  // Get the 'students' collection
  const collection = db.collection('students');

  // Insert a new document
  collection.insertOne({ 
    studentId: '123', 
    name: 'Alice', 
    major: 'Computer Science' 
  }, function(err, result) {
    if (err) {
      console.error('Error inserting document:', err);
    } else {
      console.log('Document inserted successfully:', result.insertedId);
    }
    client.close();
    console.log('Connection closed.');
  });
});