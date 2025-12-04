"use client";
import TextInput from "@/components/form/TextInput/TextInput";
import { AuthContext } from "@/providers/CounterProvider/AuthProvider/AuthProvider";
import { Button } from "flowbite-react/components/Button";
import { useRouter } from "next/dist/client/components/navigation";
import { FormEvent, useContext, useState } from "react";

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await login(email, password);
    if (ok){
      router.push('/');
    } else {
      setError('Email e/ou senhas incorretos!');
    }
  }

  return (
    <>
    <h1 className="text-2xl font-bold mb-2">login de Usuário</h1>
    <form onSubmit={handleSubmit}
      className="flex max-w-md flex-col gap-4"
    >
        <TextInput 
        value={email}
        onChange={setEmail}
        name="email" 
        label="Email"
        focus 
        />
        <TextInput 
        value={password}
        onChange={setPassword}
        name="password" 
        label="Senha"
        type="password"
        error={error}
        />
        <Button type="submit" color="cyan">Login</Button>
    </form>
    </>
  )
}
export default Login