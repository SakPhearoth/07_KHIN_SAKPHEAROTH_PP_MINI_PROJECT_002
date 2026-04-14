"use client";

import { Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { registerService } from "@/service/auth.service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export default function RegisterFormComponent() {
  const router = useRouter();

  const registerSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be atleast 6 characters"),
    birthdate: z.string().min(1, "Birthdate required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      birthdate: "",
    },
  });

  const onSubmit = async (data) => {
    const res = await registerService({
      firstName: data.name,
      lastName: "user",
      email: data.email,
      password: data.password,
      birthDate: data.birthdate,
    });

    if (!res) {
      toast.error("Register failed");
      return;
    }

    toast.success("Register Success");
    router.push("/login");
  };

  return (
    <form
      className="mt-8 space-y-5"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Full name
        </label>
        <input
          type="text"
          {...register("name")}
          className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3"
        />
        {errors.name && <p>{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          {...register("email")}
          className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3"
        />
        {errors.email && <p>{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          type="password"
          {...register("password")}
          className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3"
        />
        {errors.password && <p>{errors.password.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Birthdate
        </label>
        <input
          type="date"
          {...register("birthdate")}
          className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3"
        />
        {errors.birthdate && <p>{errors.birthdate.message}</p>}
      </div>

      <Button type="submit" className="w-full bg-lime-400">
        Create account
      </Button>
    </form>
  );
}
