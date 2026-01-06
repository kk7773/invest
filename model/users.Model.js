import mongoose from "mongoose";

const usersSchema = new mongoose.Schema({

    name: {
        type: String,
        trim: true,
        required: true
    },
    mobile: {
        type: String,
        trim: true,
        required: true,
        unique: true
    },
    password: {
        type: String,
        trim: true
    },
    token: {
        type: String,
        trim: true
    },
    referrals: [{
        type: String,
        trim: true
    }],
    investmentId: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'investment'
    }]


}, { timestamps: true });

const Users = mongoose.models.user || mongoose.model("user", usersSchema);

export default Users;