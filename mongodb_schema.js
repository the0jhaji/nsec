// MongoDB Schema for Elsevier Journals Database
// Created: May 23, 2026

// ============================================
// MAIN COLLECTIONS
// ============================================

/**
 * COLLECTION: journals
 * Description: Core journal/publication records
 */
db.createCollection("journals", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["issn", "title"],
      properties: {
        _id: {
          bsonType: "objectId",
          description: "MongoDB auto-generated unique identifier"
        },
        issn: {
          bsonType: "string",
          pattern: "^[0-9]{4}-[0-9]{4}$",
          description: "International Standard Serial Number (unique)"
        },
        productId: {
          bsonType: "string",
          description: "Elsevier Product ID"
        },
        title: {
          bsonType: "string",
          description: "Journal title"
        },
        shortcutUrl: {
          bsonType: "string",
          description: "Direct URL to journal on ScienceDirect"
        },
        subjectCollections: {
          bsonType: "array",
          description: "Primary subject categories",
          items: {
            bsonType: "string",
            examples: ["Computer Science", "Engineering", "Mathematics"]
          }
        },
        secondaryLevels: {
          bsonType: "array",
          description: "Secondary/detailed categories",
          items: {
            bsonType: "string",
            examples: [
              "Computer Science Applications",
              "Artificial Intelligence",
              "Mechanical Engineering"
            ]
          }
        },
        createdAt: {
          bsonType: "date",
          description: "Record creation timestamp"
        },
        updatedAt: {
          bsonType: "date",
          description: "Last update timestamp"
        }
      }
    }
  }
});

// Create unique index on ISSN
db.journals.createIndex({ issn: 1 }, { unique: true });

// Create indexes for search performance
db.journals.createIndex({ title: "text" });
db.journals.createIndex({ subjectCollections: 1 });
db.journals.createIndex({ secondaryLevels: 1 });
db.journals.createIndex({ productId: 1 });


/**
 * COLLECTION: categories
 * Description: Subject and secondary level categories (optional denormalization)
 */
db.createCollection("categories", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "type"],
      properties: {
        _id: {
          bsonType: "objectId"
        },
        name: {
          bsonType: "string",
          description: "Category name"
        },
        type: {
          bsonType: "string",
          enum: ["subject_collection", "secondary_level"],
          description: "Category type"
        },
        count: {
          bsonType: "int",
          description: "Number of journals in this category"
        },
        createdAt: {
          bsonType: "date"
        }
      }
    }
  }
});

db.categories.createIndex({ name: 1 }, { unique: true });
db.categories.createIndex({ type: 1 });


// ============================================
// EXAMPLE DOCUMENTS
// ============================================

// Example journal document
db.journals.insertOne({
  issn: "1570-8705",
  productId: "05481",
  title: "Ad Hoc Networks",
  shortcutUrl: "http://www.sciencedirect.com/science/journal/15708705",
  subjectCollections: ["Computer Science"],
  secondaryLevels: ["Computer Networks and Communications"],
  createdAt: new Date(),
  updatedAt: new Date()
});

db.journals.insertOne({
  issn: "0003-6870",
  productId: "03001",
  title: "Applied Ergonomics",
  shortcutUrl: "http://www.sciencedirect.com/science/journal/00036870",
  subjectCollections: ["Computer Science", "Engineering"],
  secondaryLevels: ["Applied Ergonomics", "Human Factors Engineering"],
  createdAt: new Date(),
  updatedAt: new Date()
});

db.journals.insertOne({
  issn: "0004-3702",
  productId: "05255",
  title: "Artificial Intelligence",
  shortcutUrl: "http://www.sciencedirect.com/science/journal/00043702",
  subjectCollections: ["Computer Science", "Engineering", "Mathematics"],
  secondaryLevels: [
    "Artificial Intelligence",
    "Control and Systems Engineering",
    "Computational Theory and Mathematics"
  ],
  createdAt: new Date(),
  updatedAt: new Date()
});

// Example category documents
db.categories.insertMany([
  {
    name: "Computer Science",
    type: "subject_collection",
    count: 0,
    createdAt: new Date()
  },
  {
    name: "Engineering",
    type: "subject_collection",
    count: 0,
    createdAt: new Date()
  },
  {
    name: "Computer Science Applications",
    type: "secondary_level",
    count: 25,
    createdAt: new Date()
  },
  {
    name: "Artificial Intelligence",
    type: "secondary_level",
    count: 21,
    createdAt: new Date()
  },
  {
    name: "Mechanical Engineering",
    type: "secondary_level",
    count: 19,
    createdAt: new Date()
  }
]);


// ============================================
// COMMON QUERIES
// ============================================

// Find journals by subject collection
db.journals.find({ subjectCollections: "Computer Science" });

// Find journals by secondary level
db.journals.find({ secondaryLevels: "Artificial Intelligence" });

// Text search in journal titles
db.journals.find({ $text: { $search: "networks" } });

// Find journals by product ID
db.journals.findOne({ productId: "05481" });

// Find journals by ISSN (unique lookup)
db.journals.findOne({ issn: "1570-8705" });

// Find all secondary levels for a specific journal
db.journals.findOne(
  { issn: "0004-3702" },
  { secondaryLevels: 1 }
);

// Count journals per subject collection
db.journals.aggregate([
  { $unwind: "$subjectCollections" },
  {
    $group: {
      _id: "$subjectCollections",
      count: { $sum: 1 }
    }
  },
  { $sort: { count: -1 } }
]);

// Count journals per secondary level
db.journals.aggregate([
  { $unwind: "$secondaryLevels" },
  {
    $group: {
      _id: "$secondaryLevels",
      count: { $sum: 1 }
    }
  },
  { $sort: { count: -1 } }
]);

// Find journals that appear in multiple subject collections
db.journals.aggregate([
  {
    $match: {
      subjectCollections: { $size: 2 }
    }
  }
]);

// Journals with pagination
db.journals.find().skip(10).limit(20);

// Update journal with new secondary level
db.journals.updateOne(
  { issn: "1570-8705" },
  { $push: { secondaryLevels: "New Category" } }
);

// Delete a journal by ISSN
db.journals.deleteOne({ issn: "1570-8705" });


// ============================================
// ALTERNATIVE SCHEMA (Denormalized)
// ============================================

/*
If you prefer a fully denormalized approach without a separate categories collection,
keep all data within the journals collection as shown above.

Advantages:
- Simpler queries
- Fewer collections to manage
- Better for applications that always read/update journals

Disadvantages:
- Potential data duplication
- More complex category updates across multiple documents
*/


// ============================================
// ALTERNATIVE SCHEMA (Normalized with References)
// ============================================

/*
For a more normalized approach, use references:

db.createCollection("journals", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      properties: {
        _id: { bsonType: "objectId" },
        issn: { bsonType: "string" },
        productId: { bsonType: "string" },
        title: { bsonType: "string" },
        shortcutUrl: { bsonType: "string" },
        subjectCollectionIds: {
          bsonType: "array",
          items: { bsonType: "objectId" }
        },
        secondaryLevelIds: {
          bsonType: "array",
          items: { bsonType: "objectId" }
        }
      }
    }
  }
});

db.createCollection("categories", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      properties: {
        _id: { bsonType: "objectId" },
        name: { bsonType: "string" },
        type: { bsonType: "string" }
      }
    }
  }
});

// Query with $lookup for joins:
db.journals.aggregate([
  {
    $lookup: {
      from: "categories",
      localField: "subjectCollectionIds",
      foreignField: "_id",
      as: "subjectCollections"
    }
  }
]);
*/
