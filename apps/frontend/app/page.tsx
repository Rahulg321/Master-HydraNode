import { Button } from "@/components/ui/button";
import React from "react";

import db from "@repo/db/db";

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
