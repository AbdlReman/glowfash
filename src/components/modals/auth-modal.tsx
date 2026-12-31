"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ctaB from "@/images/cta-b.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Modal,
  ModalContent,
  ModalHeaderImage,
  ModalBody,
} from "@/components/ui/modal";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  initialMode?: "login" | "register";
}

export default function AuthModal({
  open,
  onClose,
  initialMode = "login",
}: AuthModalProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, open]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onClose();
    router.push("/account");
  };

  const title = mode === "login" ? "Sign In" : "Register";

  return (
    <Modal open={open} onClose={onClose}>
      <ModalContent>
        <ModalHeaderImage src={ctaB} alt="Glowfash authentication" title={title} onClose={onClose} />

        <ModalBody>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === "login" ? (
              <>
                <Input type="text" placeholder="Your Name" value={name} onChange={(event) => setName(event.target.value)} required />

                <PasswordInput placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} required />

                <div className="flex items-center justify-between gap-4 pt-1">
                  <Checkbox size="sm" checked={rememberMe} className="w-auto" onCheckedChange={(checked) => setRememberMe(checked === true)}>
                    Remember me
                  </Checkbox>
                  <button type="button" className="text-xs font-medium text-dark/70 underline transition-colors hover:text-primary cursor-pointer">
                    Lost your password?
                  </button>
                </div>

                <Button type="submit" variant="darker" full className="mt-1">
                  Login
                </Button>
                <Button type="button" variant="outline-dark" full onClick={() => setMode("register")}>
                  Create An Account
                </Button>
              </>
            ) : (
              <>
                <Input type="email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} required />

                <PasswordInput placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} required />

                <Button type="submit" variant="darker" full className="mt-1">
                  Register
                </Button>
                <Button type="button" variant="outline-dark" full onClick={() => setMode("login")}>
                  Already has an Account
                </Button>
              </>
            )}
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
