"use client";

import { useState, useEffect } from "react";
import ctaB from "@/images/cta-b.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeaderImage,
} from "@/components/ui/modal";

export interface Address {
  id: string;
  type: "billing" | "shipping" | "other";
  title: string;
  firstName: string;
  lastName: string;
  company?: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

interface AddressModalProps {
  open: boolean;
  onClose: () => void;
  initialAddress?: Address | null;
  onSave: (address: Address) => void;
}

export default function AddressModal({
  open,
  onClose,
  initialAddress,
  onSave,
}: AddressModalProps) {
  const [type, setType] = useState<"billing" | "shipping" | "other">("billing");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [street, setStreet] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("United States");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (initialAddress) {
      setType(initialAddress.type);
      setFirstName(initialAddress.firstName);
      setLastName(initialAddress.lastName);
      setCompany(initialAddress.company || "");
      setStreet(initialAddress.street);
      setApartment(initialAddress.apartment || "");
      setCity(initialAddress.city);
      setState(initialAddress.state);
      setZip(initialAddress.zip);
      setCountry(initialAddress.country);
      setPhone(initialAddress.phone);
    } else {
      setType("shipping");
      setFirstName("");
      setLastName("");
      setCompany("");
      setStreet("");
      setApartment("");
      setCity("");
      setState("");
      setZip("");
      setCountry("United States");
      setPhone("");
    }
  }, [initialAddress, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title =
      type === "billing"
        ? "Billing Address"
        : type === "shipping"
          ? "Shipping Address"
          : `${city} Address`;

    const savedAddress: Address = {
      id: initialAddress?.id || `addr-${Date.now()}`,
      type,
      title,
      firstName,
      lastName,
      company,
      street,
      apartment,
      city,
      state,
      zip,
      country,
      phone,
    };

    onSave(savedAddress);
    onClose();
  };

  const isEditing = !!initialAddress;

  return (
    <Modal open={open} onClose={onClose}>
      <ModalContent maxWidthClassName="max-w-xl" className="max-h-[90vh]">
        <ModalHeaderImage src={ctaB} alt="Address management" title={isEditing ? "Edit Address" : "Add New Address"} onClose={onClose}/>

        <ModalBody className="overflow-y-auto gap-4">

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                Address Type *
              </label>
              <Select value={type} size="md" onChange={(e) => setType(e.target.value as "billing" | "shipping" | "other")}>
                <option value="billing">Billing Address</option>
                <option value="shipping">Shipping Address</option>
                <option value="other">Secondary / Other Address</option>
              </Select>
            </div>
            <div className="row g-4">
              <div className="column-12 sm:column-6 flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                  First Name *
                </label>
                <Input type="text" placeholder="First name" value={firstName} size="md" required onChange={(e) => setFirstName(e.target.value)} />
              </div>
              <div className="column-12 sm:column-6 flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                  Last Name *
                </label>
                <Input type="text" placeholder="Last name" value={lastName} size="md" required onChange={(e) => setLastName(e.target.value)} />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                Company Name (Optional)
              </label>
              <Input type="text" placeholder="Company name" value={company} size="md" onChange={(e) => setCompany(e.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                Street Address *
              </label>
              <Input type="text" placeholder="House number and street name" value={street} size="md" required onChange={(e) => setStreet(e.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                Apartment, Suite, Unit, Etc. (Optional)
              </label>
              <Input type="text" placeholder="Apartment, suite, unit, etc." value={apartment} size="md" onChange={(e) => setApartment(e.target.value)} />
            </div>
            <div className="row g-4">
              <div className="column-12 sm:column-6 flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                  Town / City *
                </label>
                <Input type="text" placeholder="City" value={city} size="md" required onChange={(e) => setCity(e.target.value)} />
              </div>
              <div className="column-12 sm:column-6 flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                  State / Province *
                </label>
                <Input type="text" placeholder="State" value={state} size="md" required onChange={(e) => setState(e.target.value)} />
              </div>
            </div>
            <div className="row g-4">
              <div className="column-12 sm:column-6 flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                  Zip / Postal Code *
                </label>
                <Input type="text" placeholder="ZIP Code" value={zip} size="md" required onChange={(e) => setZip(e.target.value)} />
              </div>
              <div className="column-12 sm:column-6 flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                  Country / Region *
                </label>
                <Input type="text" placeholder="Country" value={country} size="md" required onChange={(e) => setCountry(e.target.value)} />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                Phone Number *
              </label>
              <Input type="tel" placeholder="Phone number" value={phone} size="md" required onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="flex items-center gap-4 pt-2">
              <Button type="submit" >
                {isEditing ? "Save Changes" : "Add Address"}
              </Button>
              <Button type="button" variant="outline-dark" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
