"use client";

import Image from "next/image";
import Link from "next/link";
import ButtonAddComponent from "./ButtonAddComponent";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import { MoreVertical } from "lucide-react";
import { useProductStore } from "@/store/productStore";
import { deleteProductService } from "@/service/product.service";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import EditProductModal from "@/app/(site)/manage-products/EditProductModal";
import { useState } from "react";


export function StarRow({ rating = 0 }) {
  return (
    <div className="flex items-center gap-1 text-amber-400 text-sm">
      <span>{"★".repeat(Math.round(rating))}</span>
      <span className="text-gray-500 text-xs ml-1">
        {rating > 0 ? rating : "-"}
      </span>
    </div>
  );
}

export default function ProductCardComponent({ product, isManage = false }) {
  const { productId, name, productName, price, imageUrl } = product;
  const displayName = name || productName || "Product";
  const { deleteProduct } = useProductStore();
  const { data: session } = useSession();
  const [openEdit, setOpenEdit] = useState(false);

  return (
    <>
      <article className="group relative rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md">
        {isManage && (
          <div className="absolute top-3 right-3 z-50 ">
            <Dropdown>
              <DropdownTrigger>
                <button className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-100">
                  <MoreVertical size={16} />
                </button>
              </DropdownTrigger>

              <DropdownMenu aria-label="Product actions">
                <DropdownItem key="edit" onPress={() => setOpenEdit(true)}>
                  Edit
                </DropdownItem>

                <DropdownItem
                  key="delete"
                  color="danger"
                  onPress={async () => {
                    const confirmDelete = confirm("Delete this product?");
                    if (!confirmDelete) return;

                    if (!session?.user?.token) {
                      toast.error("Unauthorized");
                      return;
                    }

                    const success = await deleteProductService(
                      productId,
                      session.user.token,
                    );

                    if (!success) {
                      toast.error("Delete failed");
                      return;
                    }

                    deleteProduct(productId);
                    toast.success("Deleted");
                  }}
                >
                  Delete
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        )}

        {/* Image */}
        <Link href={`/products/${productId}`} className="block">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
            {imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.productName}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover"
              />
            ) : (
              <div className="flex size-full items-center justify-center bg-linear-to-br from-gray-100 to-lime-50/30 text-gray-400">
                ◇
              </div>
            )}
          </div>
        </Link>

        {/* Content */}
        <div className="relative mt-4 pr-14">
          <StarRow rating={product.star || 0} />

          <Link href={`/products/${productId}`}>
            <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900 hover:text-lime-700">
              {displayName}
            </h3>
          </Link>

          <p className="mt-2 text-base font-semibold tabular-nums text-gray-900">
            ${price}
          </p>
        </div>

        {/* Add button */}
        <div className="absolute bottom-4 right-4">
          <ButtonAddComponent product={product} />
        </div>
      </article>
      <EditProductModal
        open={openEdit}
        setOpen={setOpenEdit}
        product={product}
        onUpdate={(updated) => {
          deleteProduct(productId);
        }}
      />
    </>
  );
}
