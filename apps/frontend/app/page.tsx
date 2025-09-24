import { Button } from "@/components/ui/button";
import React from "react";

import db from "@repo/db/db";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description: "Home",
};

const page = async () => {
  const users = await db.user.findMany();
  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
      <Button>Hello world</Button>
    </div>
  );
};

export default page;
