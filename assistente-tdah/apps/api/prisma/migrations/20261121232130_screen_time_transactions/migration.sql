-- CreateEnum
CREATE TYPE "TransactionType" AS ENUM ('EARNED', 'SPENT');

-- CreateTable
CREATE TABLE "screen_time_transactions" (
    "id" TEXT NOT NULL,
    "child_id" TEXT NOT NULL,
    "type" "TransactionType" NOT NULL,
    "minutes" INTEGER NOT NULL,
    "note" TEXT,
    "completion_id" TEXT,
    "created_by_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "screen_time_transactions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "screen_time_transactions_completion_id_key" ON "screen_time_transactions"("completion_id");

-- CreateIndex
CREATE INDEX "screen_time_transactions_child_id_created_at_idx" ON "screen_time_transactions"("child_id", "created_at");

-- AddForeignKey
ALTER TABLE "screen_time_transactions" ADD CONSTRAINT "screen_time_transactions_child_id_fkey" FOREIGN KEY ("child_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "screen_time_transactions" ADD CONSTRAINT "screen_time_transactions_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "screen_time_transactions" ADD CONSTRAINT "screen_time_transactions_completion_id_fkey" FOREIGN KEY ("completion_id") REFERENCES "activity_completions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Cada conclusão já aprovada vira um lançamento de ganho.
INSERT INTO "screen_time_transactions" ("id", "child_id", "type", "minutes",
"completion_id", "created_by_id", "created_at")
SELECT gen_random_uuid()::text, c."child_id", 'EARNED',
c."reward_minutes_granted", c."id",
COALESCE(c."reviewed_by", a."parent_id"), COALESCE(c."reviewed_at",
c."completed_at")
FROM "activity_completions" c
JOIN "activities" a ON a."id" = c."activity_id"
WHERE c."status" = 'APPROVED' AND c."reward_minutes_granted" IS NOT NULL;