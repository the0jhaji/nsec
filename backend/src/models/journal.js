import { ObjectId } from 'mongodb';

export class Journal {
  constructor(collection) {
    this.collection = collection;
  }

  async create(journalData) {
    const journal = {
      issn: journalData.issn,
      productId: journalData.productId,
      title: journalData.title,
      shortcutUrl: journalData.shortcutUrl,
      subjectCollections: journalData.subjectCollections || [],
      secondaryLevels: journalData.secondaryLevels || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await this.collection.insertOne(journal);
    return { _id: result.insertedId, ...journal };
  }

  async findAll(filter = {}, options = {}) {
    const { skip = 0, limit = 20, sort = { createdAt: -1 } } = options;
    const journals = await this.collection
      .find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .toArray();
    return journals;
  }

  async findById(id) {
    if (!ObjectId.isValid(id)) return null;
    return await this.collection.findOne({ _id: new ObjectId(id) });
  }

  async findByIssn(issn) {
    return await this.collection.findOne({ issn });
  }

  async update(id, updateData) {
    if (!ObjectId.isValid(id)) return null;
    updateData.updatedAt = new Date();
    const result = await this.collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );
    return result.value;
  }

  async delete(id) {
    if (!ObjectId.isValid(id)) return null;
    const result = await this.collection.deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }

  async findBySubject(subject, options = {}) {
    const { skip = 0, limit = 20 } = options;
    return await this.collection
      .find({ subjectCollections: subject })
      .skip(skip)
      .limit(limit)
      .toArray();
  }

  async findBySecondaryLevel(level, options = {}) {
    const { skip = 0, limit = 20 } = options;
    return await this.collection
      .find({ secondaryLevels: level })
      .skip(skip)
      .limit(limit)
      .toArray();
  }

  async search(query) {
    return await this.collection
      .find({
        $or: [
          { title: { $regex: query, $options: 'i' } },
          { issn: { $regex: query, $options: 'i' } },
          { productId: { $regex: query, $options: 'i' } }
        ]
      })
      .toArray();
  }

  async getCountBySubject() {
    return await this.collection
      .aggregate([
        { $unwind: '$subjectCollections' },
        {
          $group: {
            _id: '$subjectCollections',
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } }
      ])
      .toArray();
  }

  async getCountBySecondaryLevel() {
    return await this.collection
      .aggregate([
        { $unwind: '$secondaryLevels' },
        {
          $group: {
            _id: '$secondaryLevels',
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } }
      ])
      .toArray();
  }

  async getStats() {
    const total = await this.collection.countDocuments({});
    const bySubject = await this.getCountBySubject();
    const byLevel = await this.getCountBySecondaryLevel();
    return { total, bySubject, byLevel };
  }

  async count(filter = {}) {
    return await this.collection.countDocuments(filter);
  }
}
