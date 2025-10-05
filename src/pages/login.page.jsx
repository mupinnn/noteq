import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { useToggle } from "../hooks/use-toggle";
import { useForm } from "../hooks/use-form";
import { useAuth } from "../hooks/use-auth";
import { getUserLogged, login, putAccessToken } from "../libs/api.lib";

export function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, toggleLoading] = useToggle();
  const { setAuthState } = useAuth();
  const { form, setForm } = useForm({
    email: "",
    password: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    toggleLoading();

    try {
      const response = await login(form);

      if (response.data) {
        putAccessToken(response.data.accessToken);
        const { data } = await getUserLogged();

        setAuthState((p) => ({ ...p, user: data }));
        navigate("/");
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
        <label htmlFor="email">Email</label>
        <input
          autoFocus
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
      <Button type="submit" isLoading={isLoading}>
        Masuk
      </Button>
      <p>
        Belum punya akun? <Link to="/register">Daftar di sini.</Link>
      </p>
    </form>
  );
}
