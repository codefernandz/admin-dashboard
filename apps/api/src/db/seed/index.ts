import { db, pool } from "../client.js";
import { users, roles, permissions, rolePermissions } from "../schema/index.js";
import { hashPassword } from "../../utils/password.js";

async function seed() {
  await db
    .insert(roles)
    .values([
      { name: "admin", description: "Acceso total" },
      { name: "manager", description: "Gestiona usuarios, sin borrar" },
      { name: "viewer", description: "Solo consulta" },
    ])
    .onConflictDoNothing();

  await db
    .insert(permissions)
    .values([
      { code: "users:read", description: "Ver una ficha concreta" },
      { code: "users:list", description: "Ver el listado completo" },
      { code: "users:create", description: "Dar de alta" },
      { code: "users:update", description: "Editar" },
      { code: "users:delete", description: "Borrar o desactivar" },
      { code: "roles:read", description: "Ver roles disponibles" },
      { code: "roles:assign", description: "Cambiar el rol de alguien" },
    ])
    .onConflictDoNothing();

  const allRoles = await db.select().from(roles);
  const allPerms = await db.select().from(permissions);

  const roleId = (name: string) => allRoles.find((r) => r.name === name)!.id;
  const permId = (code: string) => allPerms.find((p) => p.code === code)!.id;

  const map: Record<string, string[]> = {
    admin: [
      "users:read",
      "users:list",
      "users:create",
      "users:update",
      "users:delete",
      "roles:read",
      "roles:assign",
    ],
    manager: [
      "users:read",
      "users:list",
      "users:create",
      "users:update",
      "roles:read",
    ],
    viewer: ["users:read"],
  };

  await db
    .insert(rolePermissions)
    .values(
      Object.entries(map).flatMap(([role, perms]) =>
        perms.map((p) => ({ roleId: roleId(role), permissionId: permId(p) })),
      ),
    )
    .onConflictDoNothing();

  await db
    .insert(users)
    .values([
      {
        email: "admin@adminhub.dev",
        name: "Admin",
        passwordHash: await hashPassword("Adm1n#Hub2026"),
        roleId: roleId("admin"),
      },
      {
        email: "viewer@adminhub.dev",
        name: "Viewer",
        passwordHash: await hashPassword("V13wer#Hub2026"),
        roleId: roleId("viewer"),
      },
      {
        email: "manager@adminhub.dev",
        name: "Manager",
        passwordHash: await hashPassword("M4nager#Hub2026"),
        roleId: roleId("manager"),
      },
    ])
    .onConflictDoNothing();

  await pool.end();
  console.log("seed ok");
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
