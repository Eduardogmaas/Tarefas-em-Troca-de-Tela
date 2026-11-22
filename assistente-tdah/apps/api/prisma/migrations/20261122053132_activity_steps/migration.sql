-- CreateTable
CREATE TABLE "activity_steps" (
    "id" TEXT NOT NULL,
    "activity_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "activity_steps_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "activity_steps_activity_id_idx" ON "activity_steps"("activity_id");

-- AddForeignKey
ALTER TABLE "activity_steps" ADD CONSTRAINT "activity_steps_activity_id_fkey" FOREIGN KEY ("activity_id") REFERENCES "activities"("id") ON DELETE CASCADE ON UPDATE CASCADE;
