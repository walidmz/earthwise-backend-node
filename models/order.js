import mongoose from "mongoose";
const { Schema, model } = mongoose;

const orderSchema = new Schema(
  {
    location: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    isPaid: {
      type: String,
      required: false,
    },
    products : {
        type : [String], 
        required : false ,
    }
   
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model("Order", orderSchema);


export { Order };


