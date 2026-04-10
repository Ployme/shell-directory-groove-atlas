"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { submitClaimAction } from "./actions";

export function ClaimShopForm({ shopId }: { shopId: string }) {
  const [claimantName, setClaimantName] = useState("");
  const [claimantRole, setClaimantRole] = useState<string>("Owner");
  const [claimantEmail, setClaimantEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function reset() {
    setClaimantName("");
    setClaimantRole("Owner");
    setClaimantEmail("");
    setPhone("");
    setMessage("");
  }

  function submit() {
    startTransition(async () => {
      const result = await submitClaimAction({
        shopId,
        claimantName,
        claimantEmail,
        claimantRole,
        phone: phone.trim() || undefined,
        message,
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success("Thanks — we'll be in touch in 2–3 days.");
      reset();
    });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="mt-10 rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-6"
    >
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="claim-name">Your name</Label>
          <Input
            id="claim-name"
            value={claimantName}
            onChange={(e) => setClaimantName(e.target.value)}
            autoComplete="name"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label>Your role</Label>
          <Select
            value={claimantRole}
            onValueChange={(v) => setClaimantRole(v ?? "Owner")}
          >
            <SelectTrigger className="h-9 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Owner">Owner</SelectItem>
              <SelectItem value="Manager">Manager</SelectItem>
              <SelectItem value="Staff">Staff</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="claim-email">Email</Label>
            <Input
              id="claim-email"
              type="email"
              value={claimantEmail}
              onChange={(e) => setClaimantEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="claim-phone">Phone (optional)</Label>
            <Input
              id="claim-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="claim-message">How do we verify you?</Label>
          <Textarea
            id="claim-message"
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us how we can verify you work at this shop — a website email, social media, a photo, anything."
            required
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex w-full items-center justify-center h-12 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[14px] font-semibold disabled:opacity-60"
      >
        {pending ? "Sending…" : "Submit claim"}
      </button>
    </form>
  );
}
