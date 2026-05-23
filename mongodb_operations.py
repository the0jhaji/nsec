"""
MongoDB Schema Implementation for Elsevier Journals Database
Python implementation using PyMongo

Install: pip install pymongo
"""

from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError
from datetime import datetime
from typing import List, Dict, Any, Optional


class JournalDatabase:
    """Manages MongoDB operations for the journals collection"""
    
    def __init__(self, connection_string: str = "mongodb://localhost:27017/", db_name: str = "elsevier_journals"):
        """
        Initialize MongoDB connection
        
        Args:
            connection_string: MongoDB connection URI
            db_name: Database name
        """
        self.client = MongoClient(connection_string)
        self.db = self.client[db_name]
        self.journals_collection = self.db["journals"]
        self.categories_collection = self.db["categories"]
        self._setup_indexes()
    
    def _setup_indexes(self):
        """Create necessary indexes for optimal performance"""
        # Journals indexes
        self.journals_collection.create_index([("issn", 1)], unique=True)
        self.journals_collection.create_index([("title", "text")])
        self.journals_collection.create_index([("subjectCollections", 1)])
        self.journals_collection.create_index([("secondaryLevels", 1)])
        self.journals_collection.create_index([("productId", 1)])
        self.journals_collection.create_index([("createdAt", 1)])
        
        # Categories indexes
        self.categories_collection.create_index([("name", 1)], unique=True)
        self.categories_collection.create_index([("type", 1)])
        print("✓ Indexes created successfully")
    
    def insert_journal(self, issn: str, title: str, product_id: str, 
                      shortcut_url: str, subject_collections: List[str],
                      secondary_levels: List[str]) -> str:
        """
        Insert a new journal into the database
        
        Args:
            issn: International Standard Serial Number
            title: Journal title
            product_id: Elsevier Product ID
            shortcut_url: URL to journal
            subject_collections: List of primary subjects
            secondary_levels: List of secondary categories
            
        Returns:
            inserted_id: MongoDB ObjectId of inserted document
        """
        journal = {
            "issn": issn,
            "productId": product_id,
            "title": title,
            "shortcutUrl": shortcut_url,
            "subjectCollections": subject_collections,
            "secondaryLevels": secondary_levels,
            "createdAt": datetime.utcnow(),
            "updatedAt": datetime.utcnow()
        }
        
        try:
            result = self.journals_collection.insert_one(journal)
            print(f"✓ Journal inserted: {issn}")
            return str(result.inserted_id)
        except DuplicateKeyError:
            print(f"✗ Journal with ISSN {issn} already exists")
            return None
    
    def find_by_issn(self, issn: str) -> Optional[Dict]:
        """Find journal by ISSN"""
        return self.journals_collection.find_one({"issn": issn})
    
    def find_by_product_id(self, product_id: str) -> Optional[Dict]:
        """Find journal by Product ID"""
        return self.journals_collection.find_one({"productId": product_id})
    
    def find_by_subject(self, subject: str) -> List[Dict]:
        """Find all journals in a specific subject collection"""
        return list(self.journals_collection.find(
            {"subjectCollections": subject}
        ))
    
    def find_by_secondary_level(self, level: str) -> List[Dict]:
        """Find all journals in a specific secondary level"""
        return list(self.journals_collection.find(
            {"secondaryLevels": level}
        ))
    
    def search_by_title(self, query: str) -> List[Dict]:
        """Full-text search on journal titles"""
        return list(self.journals_collection.find(
            {"$text": {"$search": query}}
        ))
    
    def find_journals_with_multiple_subjects(self, min_subjects: int = 2) -> List[Dict]:
        """Find journals that appear in multiple subject collections"""
        return list(self.journals_collection.find(
            {"$expr": {"$gte": [{"$size": "$subjectCollections"}, min_subjects]}}
        ))
    
    def count_journals_by_subject(self) -> List[Dict]:
        """Count journals per subject collection"""
        pipeline = [
            {"$unwind": "$subjectCollections"},
            {
                "$group": {
                    "_id": "$subjectCollections",
                    "count": {"$sum": 1}
                }
            },
            {"$sort": {"count": -1}}
        ]
        return list(self.journals_collection.aggregate(pipeline))
    
    def count_journals_by_secondary_level(self) -> List[Dict]:
        """Count journals per secondary level"""
        pipeline = [
            {"$unwind": "$secondaryLevels"},
            {
                "$group": {
                    "_id": "$secondaryLevels",
                    "count": {"$sum": 1}
                }
            },
            {"$sort": {"count": -1}}
        ]
        return list(self.journals_collection.aggregate(pipeline))
    
    def update_journal(self, issn: str, updates: Dict) -> bool:
        """Update journal information"""
        updates["updatedAt"] = datetime.utcnow()
        result = self.journals_collection.update_one(
            {"issn": issn},
            {"$set": updates}
        )
        if result.modified_count > 0:
            print(f"✓ Journal updated: {issn}")
            return True
        else:
            print(f"✗ No journal found with ISSN: {issn}")
            return False
    
    def add_subject_to_journal(self, issn: str, subject: str) -> bool:
        """Add a subject collection to a journal"""
        result = self.journals_collection.update_one(
            {"issn": issn},
            {"$addToSet": {"subjectCollections": subject}, 
             "$set": {"updatedAt": datetime.utcnow()}}
        )
        return result.modified_count > 0
    
    def add_secondary_level_to_journal(self, issn: str, level: str) -> bool:
        """Add a secondary level to a journal"""
        result = self.journals_collection.update_one(
            {"issn": issn},
            {"$addToSet": {"secondaryLevels": level},
             "$set": {"updatedAt": datetime.utcnow()}}
        )
        return result.modified_count > 0
    
    def delete_journal(self, issn: str) -> bool:
        """Delete journal by ISSN"""
        result = self.journals_collection.delete_one({"issn": issn})
        if result.deleted_count > 0:
            print(f"✓ Journal deleted: {issn}")
            return True
        else:
            print(f"✗ No journal found with ISSN: {issn}")
            return False
    
    def get_all_journals(self, limit: int = None, skip: int = 0) -> List[Dict]:
        """Get all journals with optional pagination"""
        query = self.journals_collection.find().skip(skip)
        if limit:
            query = query.limit(limit)
        return list(query)
    
    def get_journal_count(self) -> int:
        """Total number of journals"""
        return self.journals_collection.count_documents({})
    
    # Categories management
    def insert_category(self, name: str, category_type: str, count: int = 0):
        """Insert a category"""
        category = {
            "name": name,
            "type": category_type,
            "count": count,
            "createdAt": datetime.utcnow()
        }
        try:
            self.categories_collection.insert_one(category)
            print(f"✓ Category inserted: {name}")
        except DuplicateKeyError:
            print(f"✗ Category already exists: {name}")
    
    def get_all_subjects(self) -> List[Dict]:
        """Get all subject collections"""
        return list(self.categories_collection.find(
            {"type": "subject_collection"}
        ))
    
    def get_all_secondary_levels(self) -> List[Dict]:
        """Get all secondary levels"""
        return list(self.categories_collection.find(
            {"type": "secondary_level"}
        ))
    
    def close(self):
        """Close database connection"""
        self.client.close()


# ============================================
# EXAMPLE USAGE
# ============================================

if __name__ == "__main__":
    # Initialize database connection
    db = JournalDatabase()
    
    # Insert sample journals
    journals_data = [
        {
            "issn": "1570-8705",
            "product_id": "05481",
            "title": "Ad Hoc Networks",
            "shortcut_url": "http://www.sciencedirect.com/science/journal/15708705",
            "subject_collections": ["Computer Science"],
            "secondary_levels": ["Computer Networks and Communications"]
        },
        {
            "issn": "0004-3702",
            "product_id": "05255",
            "title": "Artificial Intelligence",
            "shortcut_url": "http://www.sciencedirect.com/science/journal/00043702",
            "subject_collections": ["Computer Science", "Engineering", "Mathematics"],
            "secondary_levels": [
                "Artificial Intelligence",
                "Control and Systems Engineering",
                "Computational Theory and Mathematics"
            ]
        },
        {
            "issn": "0003-6870",
            "product_id": "03001",
            "title": "Applied Ergonomics",
            "shortcut_url": "http://www.sciencedirect.com/science/journal/00036870",
            "subject_collections": ["Computer Science", "Engineering"],
            "secondary_levels": ["Human Factors Engineering"]
        }
    ]
    
    print("=== Inserting Journals ===")
    for journal in journals_data:
        db.insert_journal(
            issn=journal["issn"],
            product_id=journal["product_id"],
            title=journal["title"],
            shortcut_url=journal["shortcut_url"],
            subject_collections=journal["subject_collections"],
            secondary_levels=journal["secondary_levels"]
        )
    
    print("\n=== Querying Journals ===")
    # Find by ISSN
    journal = db.find_by_issn("1570-8705")
    print(f"Found: {journal['title']}")
    
    # Find by subject
    cs_journals = db.find_by_subject("Computer Science")
    print(f"\nComputer Science journals: {len(cs_journals)}")
    for j in cs_journals:
        print(f"  - {j['title']}")
    
    # Count by subject
    print("\n=== Count by Subject Collection ===")
    subject_counts = db.count_journals_by_subject()
    for item in subject_counts:
        print(f"{item['_id']}: {item['count']}")
    
    # Count by secondary level
    print("\n=== Count by Secondary Level ===")
    level_counts = db.count_journals_by_secondary_level()
    for item in level_counts:
        print(f"{item['_id']}: {item['count']}")
    
    # Get statistics
    print(f"\n=== Statistics ===")
    print(f"Total journals: {db.get_journal_count()}")
    
    # Update journal
    print("\n=== Updating Journal ===")
    db.update_journal("1570-8705", {"title": "Ad Hoc Networks (Updated)"})
    
    # Add secondary level to journal
    print("\n=== Adding Secondary Level ===")
    db.add_secondary_level_to_journal("0003-6870", "Biomedical Engineering")
    
    # Find journals with multiple subjects
    print("\n=== Journals with Multiple Subjects ===")
    multi_subject = db.find_journals_with_multiple_subjects(min_subjects=2)
    for j in multi_subject:
        print(f"{j['title']}: {len(j['subjectCollections'])} subjects")
    
    # Clean up
    db.close()
