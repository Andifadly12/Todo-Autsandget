import { useState } from "react";
import CardHome from "../../componets/cardHome/CardHome";
import CardSub from "../../componets/cardSub";
import Footer from "../../componets/footer";
import Navbar from "../../componets/navbar";
import TitleHome from "../../componets/titleHome";
import ImageProfile from "../../utils/ImageProfile";
import { tasks as initialTasks } from "../../data/tasks";

type Task = {
  id: number;
  title: string;
  status: string;
};
const Dashboard = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleToggleStatus = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "Done" ? "Pendding" : "Done",
            }
          : task,
      ),
    );
  };

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((task) => task.status === "Done").length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pendding",
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-200">
      <Navbar />

      <div className="container mx-auto px-6 py-x6 flex-1">
        <TitleHome
          Title="Dashboard"
          SubTitle="Manage your productivity today 🚀"
        />

        <div className="grid lg:grid-cols-3 gap-8 mb-10">
          <CardHome
            color="bg-white/70 backdrop-blur"
            colorTitle="text-slate-400"
            colorcont="text-slate-800"
            title="Total Tasks"
            count={totalTasks}
          />

          <CardHome
            color="bg-emerald-500 text-white"
            colorTitle="opacity-80"
            colorcont=""
            title="Completed"
            count={completedTasks}
          />

          <CardHome
            color="bg-rose-500 text-white"
            colorTitle="opacity-80"
            colorcont=""
            title="Pending"
            count={pendingTasks}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white/70 backdrop-blur p-8 rounded-3xl shadow-lg border">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-semibold text-slate-800">
                Recent Tasks
              </h2>

              <button className="bg-slate-900 text-white px-6 py-2 rounded-xl hover:bg-slate-700 transition shadow">
                + Add Task
              </button>
            </div>

            <div className="space-y-4">
              {tasks.map((item) => (
                <CardSub
                  key={item.id}
                  title={item.title}
                  status={item.status}
                  onsubmit={() => handleToggleStatus(item.id)}
                  color={
                    item.status === "Done"
                      ? "text-emerald-500"
                      : "text-rose-500"
                  }
                />
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl text-center">
            <ImageProfile
              image="https://i.pravatar.cc/150"
              nama="Fadly"
              jabatan="Frontend Developer"
            />

            <button className="mt-6 w-full bg-white text-slate-900 py-3 rounded-xl hover:bg-slate-200 transition font-semibold">
              Edit Profile
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
