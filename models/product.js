import mongoose from "mongoose";
const { Schema, model } = mongoose;


const KidType = {
  Boy: 'boy',
  Women: 'girl',
  no: '  ',
};
const GenderType = {
  Men: 'Men',
  Women: 'Women',
  no: ' ',
};

const ProductCategory = {
  All: 'All',
  Clothing: 'Clothing',
  Stickers: 'Stickers',
  EcoFriendly: 'EcoFriendly',
  Accessories: 'Accessories',
  Camping: 'Camping',
  Home: 'Home',
  Technology: 'Technology',
  Family: 'Family',
  Beauty: 'Beauty',
  Garden: 'Garden',
};

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: Object.values(ProductCategory),
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: false
    },
    price: {
      type: Number,
      required: true,
    },
    inCart: {
      type : Boolean,
      default : false,
      required : false ,
    },
    gender: {
      type: String,
      enum: Object.values(GenderType),
      required: false,
    },
    kidGender: {
      type: String,
      enum: Object.values(KidType),
      required: false,
    },
    isFavorite: {
      type: Boolean,
      required: false,
    },
    isTrending: {
      type: Boolean,
      required: false,
    },
    isBestSeller: {
      type: Boolean,
      required: false,
    },
    isNeww: {
      type: Boolean,
      required: false,
    },
    isForKids: {
      type: Boolean,
      required: false,
    },
    isForAdults: {
      type: Boolean,
      required: false,
    },
    inPromo: {
      type: Boolean,
      required: false,
    },
    promoPrice: {
      type: Number,
      required: false,
    },
    rating: {
      type: Number,
      required: false,
    },
    
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);
export { Product };



