'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Dog } from 'lucide-react';
import { useUser } from "@/hooks/use-user";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login } = useUser();
  const router = useRouter();

  const handleLogin = () => {
    // This is a mock login.
    // In a real app, you would validate credentials against a backend.
    login({
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      country: 'India',
    });
    router.push('/breed-predictor');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/50">
      <Card className="mx-auto max-w-sm">
        <CardHeader className="text-center">
          <Dog className="mx-auto h-12 w-12 text-primary" />
          <CardTitle className="mt-4 font-headline text-2xl">Welcome Back!</CardTitle>
          <CardDescription>Enter your credentials to access your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" defaultValue="jane.doe@example.com" required />
            </div>
            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="ml-auto inline-block text-sm underline">
                  Forgot your password?
                </Link>
              </div>
              <Input id="password" type="password" defaultValue="password" required />
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
