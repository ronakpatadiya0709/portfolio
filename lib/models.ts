import mongoose, { Schema, model, models } from 'mongoose';

const ProjectSchema = new Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    content: { type: String },
    images: [{ type: String }],
    techStack: [{ type: String }],
    demoUrl: { type: String },
    repoUrl: { type: String },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
}, { timestamps: true });

export const Project = models.Project || model('Project', ProjectSchema);

const ExperienceSchema = new Schema({
    company: { type: String, required: true },
    role: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    description: { type: String },
    logo: { type: String },
}, { timestamps: true });

export const Experience = models.Experience || model('Experience', ExperienceSchema);

const MessageSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
}, { timestamps: true });

export const Message = models.Message || model('Message', MessageSchema);

const BlogSchema = new Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    coverImage: { type: String },
    tags: [{ type: String }],
    published: { type: Boolean, default: false },
}, { timestamps: true });

export const Blog = models.Blog || model('Blog', BlogSchema);
