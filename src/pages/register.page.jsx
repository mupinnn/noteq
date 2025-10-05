import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { useToggle } from "../hooks/use-toggle";
import { useForm } from "../hooks/use-form";
import { register } from "../libs/api.lib";

export function RegisterPage() {
  const navigate = useNavigate();
  const [isLoading, toggleLoading] = useToggle();
  const { form, setForm } = useForm({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    const { confirmPassword, ...restForm } = form;

    if (confirmPassword !== restForm.password) {
      alert("Konfirmasi kata sandi tidak cocok dengan kata sandi.");
      return;
    }

    toggleLoading();

    try {
      const { error } = await register(restForm);

      if (!error) {
        navigate("/login");
      }
    } finally {
      toggleLoading();
    }
  }

  return (
    <form
      className="p-4 brutalism-border-accent flex flex-col gap-4 w-full max-w-lg mx-auto"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="name">Nama</label>
        <input
          autoFocus
          type="text"
          required
          name="name"
          placeholder="Masukkan nama Anda . . ."
          value={form.name}
          onChange={setForm}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          required
          name="email"
          placeholder="Masukkan email Anda . . ."
          value={form.email}
          onChange={setForm}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="password">Kata Sandi</label>
        <input
          type="password"
          required
          name="password"
          placeholder="Masukkan kata sandi Anda . . ."
          value={form.password}
          onChange={setForm}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="confirmPassword">Konfirmasi Kata Sandi</label>
        <input
          type="password"
          required
          name="confirmPassword"
          placeholder="Masukkan konfirmasi kata sandi Anda . . ."
          value={form.confirmPassword}
          onChange={setForm}
        />
      </div>

      <Button type="submit" isLoading={isLoading}>
        Daftar
      </Button>
      <p>
        Sudah punya akun? <Link to="/login">Masuk di sini.</Link>
      </p>
    </form>
  );
}
