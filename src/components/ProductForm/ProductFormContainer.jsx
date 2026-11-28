import { useState, useEffect, useRef } from "react";
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { db } from "../../firebase/config";
import { ProductForm } from "./ProductForm";

const FormContainer = ({ onProductAdded, productToEdit }) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
  const [imgFile, setImgFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputKey = useRef(0);

  const descriptionLength = (watch("description") || "").length;

  useEffect(() => {
    setImgFile(null);
    fileInputKey.current += 1;

    if (productToEdit) {
      reset(productToEdit);
    } else {
      reset({
        title: "",
        price: "",
        stock: "",
        highlightTag: "",
        category: "",
        thumbnail: "",
        description: "",
      });
    }
  }, [productToEdit, reset]);

  const handleImgChange = (e) => {
    setImgFile(e.target.files[0] || null);
  };

  const handleShipment = async (data) => {
    if (!productToEdit && !imgFile) {
      toast.error("Please select an image for the product.");
      return;
    }

    setLoading(true);

    try {
      let finalImageUrl = productToEdit ? productToEdit.thumbnail : "";

      if (imgFile) {
        const apiKey = "d3c4158e058fe73cf1a47e57bc2fe35d";
        const formData = new FormData();
        formData.append("image", imgFile);

        const responseImgbb = await fetch(
          `https://api.imgbb.com/1/upload?key=${apiKey}`,
          {
            method: "POST",
            body: formData,
          },
        );

        const dataImgbb = await responseImgbb.json();
        if (!dataImgbb.success) {
          throw new Error("The image upload failed.");
        }
        finalImageUrl = dataImgbb.data.url;
      }

      const { id: _ignoredId, ...cleanData } = data;
      const completeProduct = {
        ...cleanData,
        title: data.title.trim(),
        price: parseFloat(data.price),
        stock: parseInt(data.stock, 10),
        thumbnail: finalImageUrl,
        description: (data.description || "").trim(),
      };

      if (productToEdit) {
        const docRef = doc(db, "productos dietetica", productToEdit.id);
        await updateDoc(docRef, completeProduct);
      } else {
        const productCollection = collection(db, "productos dietetica");
        await addDoc(productCollection, completeProduct);
      }

      if (onProductAdded) {
        await onProductAdded();
      } else {
        toast.success(
          productToEdit
            ? "Product updated successfully."
            : "Product saved correctly.",
        );
      }

      reset({
        title: "",
        price: "",
        stock: "",
        highlightTag: "",
        category: "",
        thumbnail: "",
        description: "",
      });
      setImgFile(null);
      fileInputKey.current += 1;
    } catch (error) {
      console.error("An error occurred:", error);
      toast.error(
        error.message === "The image upload failed."
          ? "The image upload failed. Please try again."
          : "An error occurred. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProductForm
      key={fileInputKey.current}
      register={register}
      handleSubmit={handleSubmit(handleShipment)}
      errors={errors}
      handleImgChange={handleImgChange}
      loading={loading}
      isEditing={!!productToEdit}
      productToEdit={productToEdit}
      imgFile={imgFile}
      descriptionLength={descriptionLength}
    />
  );
};

export default FormContainer;
