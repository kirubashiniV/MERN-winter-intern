import { useForm } from "react-hook-form";

function FormComponent() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      age: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto w-full max-w-md space-y-5 rounded-xl border bg-white p-6 text-left shadow-sm"
    >
      <div className="space-y-2">
        <label htmlFor="name" className="block font-medium">
          Name
        </label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          className="w-full rounded-md border px-3 py-2"
          aria-invalid={errors.name ? "true" : "false"}
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 3,
              message: "Name should be at least 3 characters",
            },
          })}
        />
        {errors.name && (
          <p role="alert" className="text-sm text-red-600">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="block font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-md border px-3 py-2"
          aria-invalid={errors.email ? "true" : "false"}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Email should have a valid email",
            },
          })}
        />
        {errors.email && (
          <p role="alert" className="text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="age" className="block font-medium">
          Age
        </label>
        <input
          id="age"
          type="number"
          placeholder="Enter your age"
          className="w-full rounded-md border px-3 py-2"
          aria-invalid={errors.age ? "true" : "false"}
          {...register("age", {
            required: "Age is required",
            valueAsNumber: true,
            validate: (value) =>
              Number.isFinite(value) || "Age should be a number",
          })}
        />
        {errors.age && (
          <p role="alert" className="text-sm text-red-600">
            {errors.age.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="block font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          className="w-full rounded-md border px-3 py-2"
          aria-invalid={errors.password ? "true" : "false"}
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password should be minimum 8 characters",
            },
          })}
        />
        {errors.password && (
          <p role="alert" className="text-sm text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-slate-900 px-4 py-2 font-medium text-white"
      >
        Submit
      </button>
    </form>
  );
}

export default FormComponent;