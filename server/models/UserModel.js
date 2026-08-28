import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    email: { type: String, unique: true, required: true},
    firstName: { type: String},
    lastName: { type: String},
    photo: { type: String, default: '' },
    mobile: { type: String},
    password: { type: String, required: true},
    createdDate: { type: Date, default: Date.now},
}, {versionKey:false});

const UserModel = mongoose.model('user', UserSchema);
export default UserModel;