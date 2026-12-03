import { uploadImage } from "@/lib/uploadimage";
import { createCategory } from "@/lib/createCategory";

async function handleAddCategory() {
  const imageUrl = await uploadImage("public/images/burger1.png");

  const newCategory = await createCategory({
    name: "Burgers",
    slug: "burgers",
    description: "All kinds of burgers",
    imageUrl,
  });

  console.log("Inserted category:", newCategory);
}

handleAddCategory();
