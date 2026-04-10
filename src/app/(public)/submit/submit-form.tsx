"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitShopAction } from "./actions";

export function SubmitShopForm() {
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [submitterEmail, setSubmitterEmail] = useState("");
  const [whyWorthIt, setWhyWorthIt] = useState("");
  const [pending, startTransition] = useTransition();

  function reset() {
    setShopName("");
    setCity("");
    setSubmitterName("");
    setSubmitterEmail("");
    setWhyWorthIt("");
  }

  function submit() {
    startTransition(async () => {
      const result = await submitShopAction({
        shopName,
        city,
        submitterName,
        submitterEmail,
        whyWorthIt,
      });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success("Thanks — we'll take a look.");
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
          <Label htmlFor="shop-name">Shop name</Label>
          <Input
            id="shop-name"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="your-name">Your name</Label>
            <Input
              id="your-name"
              value={submitterName}
              onChange={(e) => setSubmitterName(e.target.value)}
              autoComplete="name"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="your-email">Your email</Label>
            <Input
              id="your-email"
              type="email"
              value={submitterEmail}
              onChange={(e) => setSubmitterEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="why">Why&apos;s it worth a detour?</Label>
          <Textarea
            id="why"
            rows={6}
            value={whyWorthIt}
            onChange={(e) => setWhyWorthIt(e.target.value)}
            placeholder="Tell us what makes this shop different. What do they specialise in? Why should we make the trip?"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex w-full items-center justify-center h-12 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[14px] font-semibold disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send suggestion"}
      </button>
    </form>
  );
}
