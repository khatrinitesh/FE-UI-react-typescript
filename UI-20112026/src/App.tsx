import { useState, type FormEvent } from "react";
import Filter from "./Filter";
import FilterDeleteItem from "./FilterDeleteItem";
import FindUserId from "./FindUserId";
import Map from "./map";

interface User {
  name: string;
  age: number;
  role: string;
}

type Status = "idle" | "loading" | "success";

interface FormData {
  name: string;
  age: number;
  email: string;
  isSubscribed: boolean;
}

function App() {
  const [count, setCount] = useState(0);
  const [isChanged, setIsChanged] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [isLiked, setIsLiked] = useState(false);
  const [isVisibled, setIsVisibled] = useState(false);
  const [messaged, setMessaged] = useState(false);
  const [name, setName] = useState("");
  const [isEnabled, setIsEnabled] = useState(false);
  const [items, setItems] = useState<string[]>(["React", "Typescript"]);
  const [newItem, setNewItem] = useState<string>("");
  const [user, setUser] = useState<User>({
    name: "Test",
    age: 11,
    role: "Software Developer",
  });
  const [selectUser, setSelectedUser] = useState<string | null>(null);
  const [bigNumber, setBigNumber] = useState<bigint>(9007199254740993n);
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState<FormData>({
    name: "",
    age: 18,
    email: "",
    isSubscribed: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    console.log(form);
  };

  type Tab = "profile" | "settings";

  // counter
  const btnInc = () => {
    setCount((prev) => prev + 1);
  };
  const btnDec = () => {
    setCount((prev) => prev - 1);
  };
  const btnReset = () => {
    setCount(0);
  };

  // toggle change text
  const btnToggle = () => {
    setIsChanged(!isChanged);
  };

  // toggle show hide password
  const btnPwd = () => {
    setShowPassword((prev) => !prev);
  };

  // toggle theme
  const btnToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  // tabbed
  const btnTab = (tab: Tab) => {
    setActiveTab(tab);
  };

  // toggle like and unlike
  const btnLiked = () => {
    setIsLiked((prev) => !prev);
  };

  // toggle visible and invisible
  const btnVisible = () => {
    setIsVisibled((prev) => !prev);
  };

  // toggle change message
  const btnMsg = () => {
    setMessaged((prev) => !prev);
  };

  // toggle checked and unchecked
  const btnChecked = () => {
    alert("Form submitted successfully!");
  };

  // add item
  const addItem = () => {
    if (!newItem.trim()) return;
    setItems((prev) => [...prev, newItem.trim()]);
    setNewItem("");
  };

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const btnChangeName = () => {
    setUser((prev) => ({
      ...prev,
      name: "Test2",
    }));
  };
  return (
    <>
      <div className="container px-4">
        <p>{count}</p>
        <button onClick={btnInc}>+</button>
        <button onClick={btnDec}>-</button>
        <button onClick={btnReset}>Reset</button>
        <hr />
        <p>{isChanged ? "welcome back" : "hello user!"}</p>
        <button onClick={btnToggle}> {isChanged ? "Reset Text" : "Change Text"}</button>
        <hr />
        <div>
          <input type={showPassword ? "text" : "password"} />
          <button onClick={btnPwd}>{showPassword ? "Hide" : "Show"}</button>
        </div>
        <hr />
        <div className={`p-6 ${isDark ? "bg-slate-900 text-white" : "bg-slate-100 text-black"}`}>
          <h2>{isDark ? "Dark mode" : "Light mode"}</h2>
          <button onClick={btnToggleTheme}>{isDark ? "CTA - Dark mode" : "CTA - Light mode"}</button>
        </div>
        <hr />
        <div>
          <button onClick={() => btnTab("profile")}>Profile</button>
          <button onClick={() => btnTab("settings")}>Settings</button>
          {activeTab === "profile" && <h1>My Profile</h1>}
          {activeTab === "settings" && <h1>Account settings</h1>}
        </div>
        <hr />
        <button onClick={btnLiked} className={isLiked ? "text-red-500" : "text-gray-500"}>
          {isLiked ? "❤️ Liked" : "♡ Like"}
        </button>
        x
        <hr />
        <div>
          <input className="fieldInput border bg-gray-200 outline-none px-2" type="text" value={name} onChange={(e) => setName(e.target.value)} />
          <h2 className="headTitle">Hello, {name || "Guest"}!</h2>
        </div>
        <div className="fieldGrp">
          <label htmlFor="" className="fieldLbl"></label>
          <input type="text" className="fieldInput" />
        </div>
        <hr />
        <div>
          <button onClick={btnVisible}>{isVisibled ? "Hide details" : "Show details"}</button>
          {isVisibled && <p>This content is visible when state is true.</p>}
        </div>
        <hr />
        <h2>{messaged ? "Hello React" : "Welcome to Typescript"}</h2>
        <button onClick={btnMsg}>Change text</button>r
        <hr />
        <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-lg">
          <h2 className="mb-5 text-2xl font-bold text-gray-900">Checkbox Example</h2>
          <label className="mb-5 flex cursor-pointer items-center gap-3">
            <input type="checkbox" checked={isEnabled} onChange={(e) => setIsEnabled(e.currentTarget.checked)} className="h-5 w-5 cursor-pointer accent-blue-600" />
            <span className="text-sm text-gray-700">I agree to the terms and conditions</span>
          </label>
          <button type="button" onClick={btnChecked} disabled={!isEnabled} className="w-full rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition-colors duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400">
            Submit
          </button>
        </div>
        <hr />
        <div className="p-5 bg-gray-100 shadow-lg border-amber-500 border rounded-2xl grid gap-5 max-w-2xl">
          <div className="grid md:grid-cols-[70%_calc(100%-70%)] gap-5">
            <input className="bg-white border outline-none  rounded-sm px-5 py-3 border-gray-400" type="text" value={newItem} onChange={(e) => setNewItem(e.target.value)} />
            <button className="btnAddItem cursor-pointer px-5 py-3 gap-3 bg-black text-white rounded-lg w-full flex items-center justify-center" onClick={addItem}>
              <span>&#43;</span>
              Add Item
            </button>
          </div>

          {items.map((item, index) => (
            <div key={index} className="cardBlock relative bg-amber-200 rounded-lg p-5">
              {item}
              <button className="btnClose absolute top-1/2 -translate-y-1/2 right-5 text-2xl cursor-pointer" onClick={() => removeItem(index)}>
                &times;
              </button>
            </div>
          ))}
        </div>
      </div>
      <hr />
      <div>
        <h2>Name: {user.name}</h2>
        <h2>Age: {user.age}</h2>
        <p>Role: {user.role}</p>
        <button onClick={btnChangeName}>Change Name</button>
      </div>
      <hr />
      <div>
        <h2>{selectUser ?? "no user selected"}</h2>
        <button onClick={() => setSelectedUser("John")}>Select John</button>
        <button onClick={() => setSelectedUser(null)}>Clear</button>
      </div>
      <hr />
      <div>
        <h2>{bigNumber.toString()}</h2>
        <button onClick={() => setBigNumber((prev) => prev + 1n)}>Increase</button>
      </div>
      <hr />
      <div>
        <p>Status: {status}</p>

        <button onClick={() => setStatus("loading")}>Start</button>

        <button onClick={() => setStatus("success")}>Success</button>

        <button onClick={() => setStatus("idle")}>Reset</button>
      </div>
      <hr />
      <form onSubmit={handleSubmit} className="space-y-4 p-6">
        <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} className="rounded-lg border p-3" required />

        <input type="number" min={18} value={form.age} onChange={(e) => setForm((prev) => ({ ...prev, age: Number(e.target.value) }))} className="no-spinner rounded-lg border p-3" />

        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none rounded-lg border p-3" required />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.isSubscribed}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                isSubscribed: e.target.checked,
              }))
            }
          />
          Subscribe to newsletter
        </label>

        <button type="submit" className="rounded-lg bg-black px-6 py-3 text-white">
          Submit
        </button>

        {submitted && <p>Form submitted successfully!</p>}
      </form>
      <hr />
      <Map />
      <hr />
      <Filter />
      <hr />
      <FilterDeleteItem />
      <hr />
      <FindUserId />
    </>
  );
}

export default App;
