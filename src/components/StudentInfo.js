import React, { useState } from "react";
import { Trash2, Search } from "lucide-react";

export default function StudentInfo() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    obtained: "",
    max: "",
  });

  const [search, setSearch] = useState("");

  const calculatePercent = (obtained, max) => {
    if (!max) return 0;
    return ((obtained / max) * 100).toFixed(1);
  };

  const getGrade = (percent) => {
    if (percent >= 90) return "A+";
    if (percent >= 80) return "A";
    if (percent >= 70) return "B";
    if (percent >= 60) return "C";
    return "D";
  };

  const addStudent = (e) => {
    e.preventDefault();

    if (!form.name || !form.obtained || !form.max) return;

    const obtained = Number(form.obtained);
    const max = Number(form.max);

    const percent = calculatePercent(obtained, max);

    const newStudent = {
      id: Date.now(),
      name: form.name,
      obtained,
      max,
      percent,
      grade: getGrade(percent),
    };

    setStudents([...students, newStudent]);
    setForm({ name: "", obtained: "", max: "" });
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const topper = students.reduce(
    (max, s) => (s.percent > (max?.percent || 0) ? s : max),
    null
  );

  return (
    <div className="bg-white p-4 flex justify-center min-h-[400px]">

      {/* Main Container (Compact) */}
      <div className="w-full max-w-4xl grid md:grid-cols-3 gap-4">

        {/* FORM */}
        <div className="bg-gray-100 border p-4 rounded-xl text-black shadow">

          <h2 className="text-lg font-bold mb-3">➕ Add Student</h2>

          <form onSubmit={addStudent} className="space-y-2">

            <input
              placeholder="Student Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-2 rounded border outline-none focus:ring-2 focus:ring-blue-300"
            />

            <input
              type="number"
              placeholder="Obtained Marks"
              value={form.obtained}
              onChange={(e) =>
                setForm({ ...form, obtained: e.target.value })
              }
              className="w-full p-2 rounded border outline-none"
            />

            <input
              type="number"
              placeholder="Maximum Marks"
              value={form.max}
              onChange={(e) =>
                setForm({ ...form, max: e.target.value })
              }
              className="w-full p-2 rounded border outline-none"
            />

            <button className="w-full bg-black text-white p-2 rounded font-semibold hover:bg-gray-800 transition">
              Add
            </button>
          </form>
        </div>

        {/* TOPPER */}
        <div className="bg-gray-100 border p-4 rounded-xl text-black shadow">

          <h2 className="text-lg font-bold mb-3">🏆 Topper</h2>

          {topper ? (
            <div className="bg-white p-3 rounded-lg">
              <p className="font-bold">{topper.name}</p>
              <p className="text-sm">Percentage: {topper.percent}%</p>
              <p className="text-sm">Grade: {topper.grade}</p>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No data yet</p>
          )}
        </div>

        {/* LIST */}
        <div className="bg-gray-100 border p-4 rounded-xl text-black shadow">

          {/* SEARCH */}
          <div className="flex items-center bg-white p-2 rounded mb-3 border">
            <Search size={16} />
            <input
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ml-2 outline-none w-full text-sm"
            />
          </div>

          {/* LIST */}
          <div className="space-y-2 max-h-[250px] overflow-y-auto">

            {filteredStudents.map((s) => (
              <div
                key={s.id}
                className="flex justify-between items-center bg-white p-2 rounded border"
              >
                <div>
                  <p className="font-semibold text-sm">
                    {s.name} ({s.grade})
                  </p>
                  <p className="text-xs text-gray-600">
                    {s.obtained}/{s.max} = {s.percent}%
                  </p>
                </div>

                <button
                  onClick={() => deleteStudent(s.id)}
                  className="text-red-500 hover:scale-110 transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            {filteredStudents.length === 0 && (
              <p className="text-sm text-gray-500">No students found</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}