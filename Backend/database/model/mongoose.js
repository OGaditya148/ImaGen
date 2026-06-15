import mongoose from 'mongoose';

// 1. Define the Schema blueprint
const PostSchema = new mongoose.Schema({
    name: { type: String, required: true },
    prompt: { type: String, required: true }, // Fixed the typo here
    photo: { type: String, required: true },
});

// 2. Compile the Schema into a Model and export it
const Post = mongoose.model('Post', PostSchema);

export default Post;