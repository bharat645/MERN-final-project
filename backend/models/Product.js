const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    image: {
      type: String,
      default: ""
    },

    images: {
      type: [String],
      default: []
    },

    colors: {
      type: [String],
      default: []
    },

    sizes: {
      type: [String],
      default: []
    },

    stock: {
      type: Number,
      default: 0
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    }
  },
  { timestamps: true }
);

productSchema.pre("validate", function () {
  if (this.images && this.images.length > 0) {
    this.images = this.images.filter(
      (img) => typeof img === "string" && img.trim() !== ""
    );

    this.image = this.images[0] || "";
  } else if (this.image) {
    this.images = [this.image];
  }
});

module.exports = mongoose.model("Product", productSchema);