"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import Logo from "../svg/logo";
import { User, AlertCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-zinc-900 p-4">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Logo />
        </Link>

        <ul className="flex items-center gap-x-2">
          {session ? (
            <li>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  {/* Aquí está el nuevo estilo Negro y Verde */}
                  <Button
                    size="sm"
                    className="rounded-full p-3 py-3.5 bg-zinc-950 border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-zinc-950 transition-all duration-300"
                  >
                    <User className="h-15 w-15" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  className="w-48 bg-[#18181b] text-zinc-300 border-zinc-800"
                  align="end"
                >
                  <DropdownMenuItem
                    asChild
                    className="focus:bg-zinc-800 focus:text-white cursor-pointer"
                  >
                    <Link
                      href="/dashboard/profile"
                      className="flex items-center w-full"
                    >
                      <User className="mr-2 h-4 w-4" />
                      <span>Datos del Perfil</span>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator className="bg-zinc-800" />

                  <DropdownMenuItem
                    asChild
                    className="focus:bg-red-950 focus:text-red-500 text-red-400 cursor-pointer flex items-center"
                  >
                    <Link
                      href="/emergencia"
                      className="flex items-center w-full"
                    >
                      <AlertCircle className="mr-2 h-4 w-4" />
                      <span>Emergencia</span>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator className="bg-zinc-800" />

                  {/* Agregamos el evento onClick con la función signOut */}
                  <DropdownMenuItem
                    onClick={() => signOut()}
                    className="focus:bg-red-950 focus:text-red-500 text-red-500 cursor-pointer flex items-center"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Salir</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          ) : (
            <>
              <li>
                <Link
                  href="/"
                  className="block rounded-md bg-green-700 text-white px-3 py-1.5 hover:bg-green-800 transition-colors"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="block rounded-md bg-green-700 text-white px-3 py-1.5 hover:bg-green-800 transition-colors"
                >
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
