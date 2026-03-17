import { getSession } from "../../lib/auth/auth";
import { redirect } from "next/navigation";
import connectDB from "@/lib/db";
import { Board } from "@/lib/models";
import KanbanBoard from "@/components/kanban-board";
import { Suspense } from "react";

async function getBoard(userID: string) {
  "use cache";

  await connectDB();
  console.log("Fetching board for user:", userID);

  const boardDoc = await Board.findOne({
    userId: userID,
    name: "Job Hunt",
  }).populate({
    path: "columns",
    populate: { path: "jobApplications" },
  });
  if(!boardDoc) return null;

  const board = JSON.parse(JSON.stringify(boardDoc));

  return board;
}

async function DashboradPage() {
  const session = await getSession();
  const board = await getBoard(session?.user.id ?? "");


  if (!session?.user) {
    redirect("/sign-in");
  }

  console.log(board);
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black">{board.name}</h1>
          <p className="text-gray-600">Track your job application</p>
        </div>
        <KanbanBoard board={board} userId={session.user.id} />
      </div>
    </div>
  );
}
export default async function Dashborad() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <DashboradPage />
    </Suspense>
  );
}
