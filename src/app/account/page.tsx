import React from "react";
import PageHeader from "@/components/sections/page-header";
import AccountDashboard from "@/components/sections/account-dashboard";

export default function AccountPage() {
  return (
    <React.Fragment>
      <PageHeader heading="My Account" breadcrumb={[ { label: "Home", href: "/" }, { label: "My Account" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <AccountDashboard />
      </main>
    </React.Fragment>
  );
}
