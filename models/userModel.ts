import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            index: true,
            min: 5,
            max: 30,
            trim: true
        },

        password: {
            type: String,
            required: [true, "Password is Required!"],
            min: 8,
            trim: true
        },

        email: {
            type: String,
            required: [true, "email is Required!"],
            trim: true
        },

        fullname: {
            type: String,
        },

        isVerified: {
            type: Boolean,
            default: false
        },

        isAdmin: {
            type: Boolean,
            default: false
        }

    },
    {
        timestamps: true
    })

export const User = mongoose.models.users || mongoose.model('users', userSchema);

// User => users in mongoDB