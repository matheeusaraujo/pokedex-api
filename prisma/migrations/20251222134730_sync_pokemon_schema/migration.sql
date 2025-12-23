/*
  Warnings:

  - Added the required column `pokeApiId` to the `Pokemon` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Pokemon" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "pokeApiId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "image" TEXT NOT NULL
);
INSERT INTO "new_Pokemon" ("id", "image", "name", "type") SELECT "id", "image", "name", "type" FROM "Pokemon";
DROP TABLE "Pokemon";
ALTER TABLE "new_Pokemon" RENAME TO "Pokemon";
CREATE UNIQUE INDEX "Pokemon_pokeApiId_key" ON "Pokemon"("pokeApiId");
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
