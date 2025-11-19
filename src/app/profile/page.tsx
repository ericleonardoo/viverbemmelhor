// src/app/profile/page.tsx
"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LoaderCircle, User, Mail, LogOut } from "lucide-react";

export default function ProfilePage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoaderCircle className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl py-12 px-4 md:px-6">
      <Card>
        <CardHeader className="text-center">
          <Avatar className="w-24 h-24 mx-auto mb-4 border-2 border-primary">
            <AvatarImage src={user.photoURL || undefined} alt={user.displayName || "User"} />
            <AvatarFallback className="text-3xl">
              {user.displayName ? user.displayName.charAt(0).toUpperCase() : <User />}
            </AvatarFallback>
          </Avatar>
          <CardTitle className="text-3xl font-bold font-headline">{user.displayName || "Usuário"}</CardTitle>
          <CardDescription>Gerencie suas informações e preferências.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-md bg-muted/50">
                <User className="h-5 w-5 text-primary" />
                <div>
                    <p className="text-sm text-muted-foreground">Nome Completo</p>
                    <p className="font-semibold">{user.displayName}</p>
                </div>
            </div>
             <div className="flex items-center gap-4 p-4 rounded-md bg-muted/50">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                    <p className="text-sm text-muted-foreground">E-mail</p>
                    <p className="font-semibold">{user.email}</p>
                </div>
            </div>
            <Button variant="outline" className="w-full">
                Editar Perfil
            </Button>
            <Button variant="destructive" className="w-full" onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" />
                Sair
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}

    